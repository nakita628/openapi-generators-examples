import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ActiveOrHistoricCurrencyCodeSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3,3}$/),
).annotate({
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode = Schema.Schema.Type<
  typeof ActiveOrHistoricCurrencyCodeSchema
>

export const BuildingNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({ description: 'Number that identifies the position of a building on a street.' })

export type BuildingNumber = Schema.Schema.Type<typeof BuildingNumberSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
  description: 'Nation with its own government.',
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Identifies a subdivision of a country such as state, region, county.' })

export type CountrySubDivision = Schema.Schema.Type<typeof CountrySubDivisionSchema>

export const DepartmentSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Identification of a division of a large organisation or building.' })

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const FileSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type File = Schema.Schema.Type<typeof FileSchema>

export const ISODateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Schema.Schema.Type<typeof ISODateTimeSchema>

export const Identification0Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export type Identification0 = Schema.Schema.Type<typeof Identification0Schema>

export const Identification1Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export type Identification1 = Schema.Schema.Type<typeof Identification1Schema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    First: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Last: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Prev: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['First', 'Last', 'Next', 'Prev', 'Self'].includes(key)),
    ),
  )
  .annotate({ description: 'Links relevant to the payload' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.StructWithRest(
  Schema.Struct({
    FirstAvailableDateTime: Schema.optionalKey(ISODateTimeSchema),
    LastAvailableDateTime: Schema.optionalKey(ISODateTimeSchema),
    TotalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['FirstAvailableDateTime', 'LastAvailableDateTime', 'TotalPages'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Meta Data relevant to the payload' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const NameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name = Schema.Schema.Type<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Schema.String.check(
  Schema.isPattern(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/),
).annotate({
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Schema.Schema.Type<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Schema.StructWithRest(
  Schema.Struct({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
    ),
  )
  .annotate({ description: 'Amount of money associated with the charge type.' })

export type OBActiveOrHistoricCurrencyAndAmount = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBAddressTypeCodeSchema = Schema.Literals([
  'Business',
  'Correspondence',
  'DeliveryTo',
  'MailTo',
  'POBox',
  'Postal',
  'Residential',
  'Statement',
]).annotate({ description: 'Identifies the nature of the postal address.' })

export type OBAddressTypeCode = Schema.Schema.Type<typeof OBAddressTypeCodeSchema>

export const OBExternalAccountIdentification4CodeSchema = Schema.String.annotate({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalAccountIdentification4Code = Schema.Schema.Type<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const OBCashAccountCreditor3Schema = Schema.Struct({
  Identification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: Schema.String.annotate({
    description:
      'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  }),
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  SecondaryIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description:
        'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    }),
  ),
})

export type OBCashAccountCreditor3 = Schema.Schema.Type<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = Schema.Struct({
  Identification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    }),
  ),
  SchemeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBExternalAccountIdentification4Code',
    }),
  ),
  SecondaryIdentification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
    }),
  ),
}).annotate({
  description:
    '^ Only incuded in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
})

export type OBCashAccountDebtor4 = Schema.Schema.Type<typeof OBCashAccountDebtor4Schema>

export const OBChargeBearerType1CodeSchema = Schema.Literals([
  'BorneByCreditor',
  'BorneByDebtor',
  'FollowingServiceLevel',
  'Shared',
]).annotate({
  description:
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
})

export type OBChargeBearerType1Code = Schema.Schema.Type<typeof OBChargeBearerType1CodeSchema>

export const OBError1Schema = Schema.StructWithRest(
  Schema.Struct({
    ErrorCode: Schema.String.annotate({
      description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing',
    }),
    Message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    }),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ErrorCode', 'Message', 'Path', 'Url'].includes(key)),
  ),
)

export type OBError1 = Schema.Schema.Type<typeof OBError1Schema>

export const OBErrorResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'High level textual error code, to help categorize the errors.' }),
    Errors: Schema.Array(OBError1Schema).check(Schema.isMinLength(1)),
    Id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Errors', 'Id', 'Message'].includes(key)),
    ),
  )
  .annotate({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })

export type OBErrorResponse1 = Schema.Schema.Type<typeof OBErrorResponse1Schema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = Schema.String.annotate({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalFinancialInstitutionIdentification4Code = Schema.Schema.Type<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBExternalLocalInstrument1CodeSchema = Schema.String.annotate({
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.',
})

export type OBExternalLocalInstrument1Code = Schema.Schema.Type<
  typeof OBExternalLocalInstrument1CodeSchema
>

export const OBExternalPaymentChargeType1CodeSchema = Schema.String.annotate({
  description: 'Charge type, in a coded form.',
})

export type OBExternalPaymentChargeType1Code = Schema.Schema.Type<
  typeof OBExternalPaymentChargeType1CodeSchema
>

export const PostCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export type PostCode = Schema.Schema.Type<typeof PostCodeSchema>

export const StreetNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Name of a street or thoroughfare.' })

export type StreetName = Schema.Schema.Type<typeof StreetNameSchema>

export const SubDepartmentSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Identification of a sub-division of a large organisation or building.' })

export type SubDepartment = Schema.Schema.Type<typeof SubDepartmentSchema>

export const TownNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export type TownName = Schema.Schema.Type<typeof TownNameSchema>

export const OBPostalAddress6Schema = Schema.StructWithRest(
  Schema.Struct({
    AddressLine: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ).annotate({
          description:
            'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        }),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(7)),
    ),
    AddressType: Schema.optionalKey(OBAddressTypeCodeSchema),
    BuildingNumber: Schema.optionalKey(BuildingNumberSchema),
    Country: Schema.optionalKey(CountryCodeSchema),
    CountrySubDivision: Schema.optionalKey(CountrySubDivisionSchema),
    Department: Schema.optionalKey(DepartmentSchema),
    PostCode: Schema.optionalKey(PostCodeSchema),
    StreetName: Schema.optionalKey(StreetNameSchema),
    SubDepartment: Schema.optionalKey(SubDepartmentSchema),
    TownName: Schema.optionalKey(TownNameSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AddressLine',
          'AddressType',
          'BuildingNumber',
          'Country',
          'CountrySubDivision',
          'Department',
          'PostCode',
          'StreetName',
          'SubDepartment',
          'TownName',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  })

export type OBPostalAddress6 = Schema.Schema.Type<typeof OBPostalAddress6Schema>

export const OBRisk1Schema = Schema.StructWithRest(
  Schema.Struct({
    DeliveryAddress: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          AddressLine: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description:
                  'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
              }),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(2)),
          ),
          BuildingNumber: Schema.optionalKey(BuildingNumberSchema),
          Country: Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
            description: 'Nation with its own government, occupying a particular territory.',
          }),
          CountrySubDivision: Schema.optionalKey(CountrySubDivisionSchema),
          PostCode: Schema.optionalKey(PostCodeSchema),
          StreetName: Schema.optionalKey(StreetNameSchema),
          TownName: TownNameSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'AddressLine',
                'BuildingNumber',
                'Country',
                'CountrySubDivision',
                'PostCode',
                'StreetName',
                'TownName',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Information that locates and identifies a specific address, as defined by postal services or in free format text.',
        }),
    ),
    MerchantCategoryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ).annotate({
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantCustomerIdentification: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 70, {
          expected: 'a string of at most 70 characters',
        }),
      ).annotate({ description: 'The unique customer identifier of the PSU with the merchant.' }),
    ),
    PaymentContextCode: Schema.optionalKey(
      Schema.Literals([
        'BillPayment',
        'EcommerceGoods',
        'EcommerceServices',
        'Other',
        'PartyToParty',
      ]).annotate({ description: 'Specifies the payment context' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'DeliveryAddress',
          'MerchantCategoryCode',
          'MerchantCustomerIdentification',
          'PaymentContextCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Payments.',
  })

export type OBRisk1 = Schema.Schema.Type<typeof OBRisk1Schema>

export const OBSCASupportData1Schema = Schema.Struct({
  AppliedAuthenticationApproach: Schema.optionalKey(
    Schema.Literals(['CA', 'SCA']).annotate({
      description:
        'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP',
    }),
  ),
  ReferencePaymentOrderId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
    }),
  ),
  RequestedSCAExemptionType: Schema.optionalKey(
    Schema.Literals([
      'BillPayment',
      'ContactlessTravel',
      'EcommerceGoods',
      'EcommerceServices',
      'Kiosk',
      'Parking',
      'PartyToParty',
    ]).annotate({
      description:
        'This field allows a PISP to request specific SCA Exemption for a Payment Initiation',
    }),
  ),
}).annotate({ description: 'Supporting Data provided by TPP, when requesting SCA Exemption.' })

export type OBSCASupportData1 = Schema.Schema.Type<typeof OBSCASupportData1Schema>

export const OBSupplementaryData1Schema = Schema.Struct({}).annotate({
  description:
    'Additional information that can not be captured in the structured fields and/or any other specific block.',
})

export type OBSupplementaryData1 = Schema.Schema.Type<typeof OBSupplementaryData1Schema>

export const SecondaryIdentificationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 34, {
    expected: 'a string of at most 34 characters',
  }),
).annotate({
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export type SecondaryIdentification = Schema.Schema.Type<typeof SecondaryIdentificationSchema>

export const OBWriteDomestic2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomestic2 = Schema.Schema.Type<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['Authorisation', 'Initiation', 'ReadRefundAccount', 'SCASupportData'].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticConsent4 = Schema.Schema.Type<typeof OBWriteDomesticConsent4Schema>

export const OBWriteDomesticConsentResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Status: Schema.Literals([
          'Authorised',
          'AwaitingAuthorisation',
          'Consumed',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of consent resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'CutOffDateTime',
            'Debtor',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'ReadRefundAccount',
            'SCASupportData',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
  ),
)

export type OBWriteDomesticConsentResponse5 = Schema.Schema.Type<
  typeof OBWriteDomesticConsentResponse5Schema
>

export const OBWriteDomesticResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        DomesticPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
        }),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Schema.Literals([
                'Authorised',
                'AwaitingFurtherAuthorisation',
                'Rejected',
              ]).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ExpirationDateTime',
                    'LastUpdateDateTime',
                    'NumberReceived',
                    'NumberRequired',
                    'Status',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Refund: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Account: Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 350, {
                      expected: 'a string of at most 350 characters',
                    }),
                  ).annotate({
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify an account.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['Account'].includes(key)),
              ),
            )
            .annotate({
              description:
                'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
            }),
        ),
        Status: Schema.Literals([
          'AcceptedCreditSettlementCompleted',
          'AcceptedSettlementCompleted',
          'AcceptedSettlementInProcess',
          'AcceptedWithoutPosting',
          'Pending',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of the payment information group.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'Debtor',
            'DomesticPaymentId',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'MultiAuthorisation',
            'Refund',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticResponse5 = Schema.Schema.Type<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticScheduled2 = Schema.Schema.Type<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticScheduledConsent4 = Schema.Schema.Type<
  typeof OBWriteDomesticScheduledConsent4Schema
>

export const OBWriteDomesticScheduledConsentResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Status: Schema.Literals([
          'Authorised',
          'AwaitingAuthorisation',
          'Consumed',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of consent resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'CutOffDateTime',
            'Debtor',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
  ),
)

export type OBWriteDomesticScheduledConsentResponse5 = Schema.Schema.Type<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const OBWriteDomesticScheduledResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        DomesticScheduledPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
        }),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'DebtorAccount',
                  'EndToEndIdentification',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'LocalInstrument',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Schema.Literals([
                'Authorised',
                'AwaitingFurtherAuthorisation',
                'Rejected',
              ]).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ExpirationDateTime',
                    'LastUpdateDateTime',
                    'NumberReceived',
                    'NumberRequired',
                    'Status',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Refund: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Account: Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 350, {
                      expected: 'a string of at most 350 characters',
                    }),
                  ).annotate({
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify an account.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['Account'].includes(key)),
              ),
            )
            .annotate({
              description:
                'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
            }),
        ),
        Status: Schema.Literals([
          'Cancelled',
          'InitiationCompleted',
          'InitiationFailed',
          'InitiationPending',
        ]).annotate({ description: 'Specifies the status of the payment order resource.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'Debtor',
            'DomesticScheduledPaymentId',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'MultiAuthorisation',
            'Refund',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticScheduledResponse5 = Schema.Schema.Type<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            RecurringPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'DebtorAccount',
                  'FinalPaymentAmount',
                  'FinalPaymentDateTime',
                  'FirstPaymentAmount',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'NumberOfPayments',
                  'RecurringPaymentAmount',
                  'RecurringPaymentDateTime',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticStandingOrder3 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrder3Schema
>

export const OBWriteDomesticStandingOrderConsent5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            RecurringPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'DebtorAccount',
                  'FinalPaymentAmount',
                  'FinalPaymentDateTime',
                  'FirstPaymentAmount',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'NumberOfPayments',
                  'RecurringPaymentAmount',
                  'RecurringPaymentDateTime',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticStandingOrderConsent5 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            RecurringPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'DebtorAccount',
                  'FinalPaymentAmount',
                  'FinalPaymentDateTime',
                  'FirstPaymentAmount',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'NumberOfPayments',
                  'RecurringPaymentAmount',
                  'RecurringPaymentDateTime',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Status: Schema.Literals([
          'Authorised',
          'AwaitingAuthorisation',
          'Consumed',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of consent resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'CutOffDateTime',
            'Debtor',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
  ),
)

export type OBWriteDomesticStandingOrderConsentResponse6 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

export const OBWriteDomesticStandingOrderResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        DomesticStandingOrderId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            RecurringPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'CreditorAccount',
                  'DebtorAccount',
                  'FinalPaymentAmount',
                  'FinalPaymentDateTime',
                  'FirstPaymentAmount',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'NumberOfPayments',
                  'RecurringPaymentAmount',
                  'RecurringPaymentDateTime',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Schema.Literals([
                'Authorised',
                'AwaitingFurtherAuthorisation',
                'Rejected',
              ]).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ExpirationDateTime',
                    'LastUpdateDateTime',
                    'NumberReceived',
                    'NumberRequired',
                    'Status',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Refund: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Account: Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 350, {
                      expected: 'a string of at most 350 characters',
                    }),
                  ).annotate({
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify an account.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['Account'].includes(key)),
              ),
            )
            .annotate({
              description:
                'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
            }),
        ),
        Status: Schema.Literals([
          'Cancelled',
          'InitiationCompleted',
          'InitiationFailed',
          'InitiationPending',
        ]).annotate({ description: 'Specifies the status of the payment order resource.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'Debtor',
            'DomesticStandingOrderId',
            'Initiation',
            'MultiAuthorisation',
            'Refund',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticStandingOrderResponse6 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ControlSum',
                  'DebtorAccount',
                  'FileHash',
                  'FileReference',
                  'FileType',
                  'LocalInstrument',
                  'NumberOfTransactions',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data'].includes(key))))

export type OBWriteFile2 = Schema.Schema.Type<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ControlSum',
                  'DebtorAccount',
                  'FileHash',
                  'FileReference',
                  'FileType',
                  'LocalInstrument',
                  'NumberOfTransactions',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['Authorisation', 'Initiation', 'SCASupportData'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data'].includes(key))))

export type OBWriteFileConsent3 = Schema.Schema.Type<typeof OBWriteFileConsent3Schema>

export const OBWriteFileConsentResponse4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ControlSum',
                  'DebtorAccount',
                  'FileHash',
                  'FileReference',
                  'FileType',
                  'LocalInstrument',
                  'NumberOfTransactions',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Status: Schema.Literals([
          'Authorised',
          'AwaitingAuthorisation',
          'AwaitingUpload',
          'Consumed',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of consent resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'CutOffDateTime',
            'Debtor',
            'Initiation',
            'SCASupportData',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteFileConsentResponse4 = Schema.Schema.Type<
  typeof OBWriteFileConsentResponse4Schema
>

export const OBWriteFileResponse3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        FilePaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ControlSum',
                  'DebtorAccount',
                  'FileHash',
                  'FileReference',
                  'FileType',
                  'LocalInstrument',
                  'NumberOfTransactions',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Schema.Literals([
                'Authorised',
                'AwaitingFurtherAuthorisation',
                'Rejected',
              ]).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ExpirationDateTime',
                    'LastUpdateDateTime',
                    'NumberReceived',
                    'NumberRequired',
                    'Status',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Status: Schema.Literals([
          'InitiationCompleted',
          'InitiationFailed',
          'InitiationPending',
        ]).annotate({ description: 'Specifies the status of the payment order resource.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'Debtor',
            'FilePaymentId',
            'Initiation',
            'MultiAuthorisation',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteFileResponse3 = Schema.Schema.Type<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        FundsAvailableResult: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              FundsAvailable: Schema.Boolean.annotate({
                description:
                  'Flag to indicate the availability of funds given the Amount in the consent request.',
              }),
              FundsAvailableDateTime: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Date and time at which the funds availability check was generated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['FundsAvailable', 'FundsAvailableDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'Result of a funds availability check.' }),
        ),
        SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['FundsAvailableResult', 'SupplementaryData'].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteFundsConfirmationResponse1 = Schema.Schema.Type<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternational3 = Schema.Schema.Type<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['Authorisation', 'Initiation', 'ReadRefundAccount', 'SCASupportData'].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalConsent5 = Schema.Schema.Type<
  typeof OBWriteInternationalConsent5Schema
>

export const OBWriteInternationalConsentResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ContractIdentification',
                    'ExchangeRate',
                    'ExpirationDateTime',
                    'RateType',
                    'UnitCurrency',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Status: Schema.Literals([
          'Authorised',
          'AwaitingAuthorisation',
          'Consumed',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of consent resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'CutOffDateTime',
            'Debtor',
            'ExchangeRateInformation',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'ReadRefundAccount',
            'SCASupportData',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
  ),
)

export type OBWriteInternationalConsentResponse6 = Schema.Schema.Type<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ContractIdentification',
                    'ExchangeRate',
                    'ExpirationDateTime',
                    'RateType',
                    'UnitCurrency',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
        InternationalPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
        }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Schema.Literals([
                'Authorised',
                'AwaitingFurtherAuthorisation',
                'Rejected',
              ]).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ExpirationDateTime',
                    'LastUpdateDateTime',
                    'NumberReceived',
                    'NumberRequired',
                    'Status',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Refund: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Account: Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 350, {
                      expected: 'a string of at most 350 characters',
                    }),
                  ).annotate({
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify an account.' }),
              Agent: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Identification: Schema.optionalKey(Identification1Schema),
                    Name: Schema.optionalKey(NameSchema),
                    PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                    SchemeName: Schema.optionalKey(
                      OBExternalFinancialInstitutionIdentification4CodeSchema,
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  }),
              ),
              Creditor: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 140, {
                          expected: 'a string of at most 140 characters',
                        }),
                      ).annotate({
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Set of elements used to identify a person or an organisation.',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['Account', 'Agent', 'Creditor'].includes(key)),
            ),
          ),
        ),
        Status: Schema.Literals([
          'AcceptedCreditSettlementCompleted',
          'AcceptedSettlementCompleted',
          'AcceptedSettlementInProcess',
          'AcceptedWithoutPosting',
          'Pending',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of the payment information group.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'Debtor',
            'ExchangeRateInformation',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'InternationalPaymentId',
            'MultiAuthorisation',
            'Refund',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalResponse5 = Schema.Schema.Type<
  typeof OBWriteInternationalResponse5Schema
>

export const OBWriteInternationalScheduled3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalScheduled3 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduled3Schema
>

export const OBWriteInternationalScheduledConsent5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalScheduledConsent5 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ContractIdentification',
                    'ExchangeRate',
                    'ExpirationDateTime',
                    'RateType',
                    'UnitCurrency',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Status: Schema.Literals([
          'Authorised',
          'AwaitingAuthorisation',
          'Consumed',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of consent resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'CutOffDateTime',
            'Debtor',
            'ExchangeRateInformation',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
  ),
)

export type OBWriteInternationalScheduledConsentResponse6 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ContractIdentification',
                    'ExchangeRate',
                    'ExpirationDateTime',
                    'RateType',
                    'UnitCurrency',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'ContractIdentification',
                        'ExchangeRate',
                        'RateType',
                        'UnitCurrency',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Reference: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 140, {
                        expected: 'a string of at most 140 characters',
                      }),
                    ).annotate({
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Reference', 'Unstructured'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                }),
            ),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'EndToEndIdentification',
                  'ExchangeRateInformation',
                  'ExtendedPurpose',
                  'InstructedAmount',
                  'InstructionIdentification',
                  'InstructionPriority',
                  'LocalInstrument',
                  'Purpose',
                  'RemittanceInformation',
                  'RequestedExecutionDateTime',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
        InternationalScheduledPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
        }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Schema.Literals([
                'Authorised',
                'AwaitingFurtherAuthorisation',
                'Rejected',
              ]).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ExpirationDateTime',
                    'LastUpdateDateTime',
                    'NumberReceived',
                    'NumberRequired',
                    'Status',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Refund: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Account: Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 350, {
                      expected: 'a string of at most 350 characters',
                    }),
                  ).annotate({
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify an account.' }),
              Agent: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Identification: Schema.optionalKey(Identification1Schema),
                    Name: Schema.optionalKey(NameSchema),
                    PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                    SchemeName: Schema.optionalKey(
                      OBExternalFinancialInstitutionIdentification4CodeSchema,
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  }),
              ),
              Creditor: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 140, {
                          expected: 'a string of at most 140 characters',
                        }),
                      ).annotate({
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Set of elements used to identify a person or an organisation.',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['Account', 'Agent', 'Creditor'].includes(key)),
            ),
          ),
        ),
        Status: Schema.Literals([
          'Cancelled',
          'InitiationCompleted',
          'InitiationFailed',
          'InitiationPending',
        ]).annotate({ description: 'Specifies the status of the payment order resource.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'Debtor',
            'ExchangeRateInformation',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Initiation',
            'InternationalScheduledPaymentId',
            'MultiAuthorisation',
            'Refund',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalScheduledResponse6 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'ExtendedPurpose',
                  'FinalPaymentDateTime',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'InstructedAmount',
                  'NumberOfPayments',
                  'Purpose',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalStandingOrder4 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'ExtendedPurpose',
                  'FinalPaymentDateTime',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'InstructedAmount',
                  'NumberOfPayments',
                  'Purpose',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalStandingOrderConsent6 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'ExtendedPurpose',
                  'FinalPaymentDateTime',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'InstructedAmount',
                  'NumberOfPayments',
                  'Purpose',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Status: Schema.Literals([
          'Authorised',
          'AwaitingAuthorisation',
          'Consumed',
          'Rejected',
        ]).annotate({ description: 'Specifies the status of resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Authorisation',
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'CutOffDateTime',
            'Debtor',
            'Initiation',
            'Permission',
            'ReadRefundAccount',
            'SCASupportData',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
  ),
)

export type OBWriteInternationalStandingOrderConsentResponse7 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Amount', 'ChargeBearer', 'Type'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            ChargeBearer: Schema.optionalKey(OBChargeBearerType1CodeSchema),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
              Schema.Struct({
                Identification: Identification0Schema,
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                      key,
                    ),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  SchemeName: Schema.optionalKey(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2,2}/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Schema.String.check(
              Schema.isPattern(
                /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
              ),
            ).annotate({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            NumberOfPayments: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ).annotate({
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'ChargeBearer',
                  'Creditor',
                  'CreditorAccount',
                  'CreditorAgent',
                  'CurrencyOfTransfer',
                  'DebtorAccount',
                  'DestinationCountryCode',
                  'ExtendedPurpose',
                  'FinalPaymentDateTime',
                  'FirstPaymentDateTime',
                  'Frequency',
                  'InstructedAmount',
                  'NumberOfPayments',
                  'Purpose',
                  'Reference',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
        InternationalStandingOrderId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
        }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Schema.Literals([
                'Authorised',
                'AwaitingFurtherAuthorisation',
                'Rejected',
              ]).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'ExpirationDateTime',
                    'LastUpdateDateTime',
                    'NumberReceived',
                    'NumberRequired',
                    'Status',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Refund: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Account: Schema.StructWithRest(
                Schema.Struct({
                  Identification: Identification0Schema,
                  Name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 350, {
                      expected: 'a string of at most 350 characters',
                    }),
                  ).annotate({
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify an account.' }),
              Agent: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Identification: Schema.optionalKey(Identification1Schema),
                    Name: Schema.optionalKey(NameSchema),
                    PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                    SchemeName: Schema.optionalKey(
                      OBExternalFinancialInstitutionIdentification4CodeSchema,
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Identification', 'Name', 'PostalAddress', 'SchemeName'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  }),
              ),
              Creditor: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 350, {
                          expected: 'a string of at most 350 characters',
                        }),
                      ).annotate({
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['Name', 'PostalAddress'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Set of elements used to identify a person or an organisation.',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['Account', 'Agent', 'Creditor'].includes(key)),
            ),
          ),
        ),
        Status: Schema.Literals([
          'Cancelled',
          'InitiationCompleted',
          'InitiationFailed',
          'InitiationPending',
        ]).annotate({ description: 'Specifies the status of resource in code form.' }),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Charges',
            'ConsentId',
            'CreationDateTime',
            'Debtor',
            'Initiation',
            'InternationalStandingOrderId',
            'MultiAuthorisation',
            'Refund',
            'Status',
            'StatusUpdateDateTime',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalStandingOrderResponse7 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetailsResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        PaymentStatus: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                PaymentTransactionId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 210, {
                    expected: 'a string of at most 210 characters',
                  }),
                ).annotate({
                  description:
                    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
                }),
                Status: Schema.Literals([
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
                ]).annotate({
                  description: 'Status of a transfe, as assigned by the transaction administrator.',
                }),
                StatusDetail: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      LocalInstrument: Schema.optionalKey(OBExternalLocalInstrument1CodeSchema),
                      Status: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 128, {
                          expected: 'a string of at most 128 characters',
                        }),
                      ).annotate({
                        description:
                          'Status of a transfer, as assigned by the transaction administrator.',
                      }),
                      StatusReason: Schema.optionalKey(
                        Schema.Literals([
                          'Cancelled',
                          'PendingFailingSettlement',
                          'PendingSettlement',
                          'Proprietary',
                          'ProprietaryRejection',
                          'Suspended',
                          'Unmatched',
                        ]).annotate({
                          description: 'Reason Code provided for the status of a transfer.',
                        }),
                      ),
                      StatusReasonDescription: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 256, {
                            expected: 'a string of at most 256 characters',
                          }),
                        ).annotate({
                          description: 'Reason provided for the status of a transfer.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'LocalInstrument',
                            'Status',
                            'StatusReason',
                            'StatusReasonDescription',
                          ].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description: 'Payment status details as per underlying Payment Rail.',
                    }),
                ),
                StatusUpdateDateTime: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the status was assigned to the transfer.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'PaymentTransactionId',
                      'Status',
                      'StatusDetail',
                      'StatusUpdateDateTime',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Payment status details.' }),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['PaymentStatus'].includes(key)),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWritePaymentDetailsResponse1 = Schema.Schema.Type<
  typeof OBWritePaymentDetailsResponse1Schema
>

export const AuthorizationParamsSchema = Schema.String
export const ConsentIdParamsSchema = Schema.String
export const DomesticPaymentIdParamsSchema = Schema.String
export const DomesticScheduledPaymentIdParamsSchema = Schema.String
export const DomesticStandingOrderIdParamsSchema = Schema.String
export const FilePaymentIdParamsSchema = Schema.String
export const InternationalPaymentIdParamsSchema = Schema.String
export const InternationalScheduledPaymentIdParamsSchema = Schema.String
export const InternationalStandingOrderPaymentIdParamsSchema = Schema.String
export const XCustomerUserAgentParamsSchema = Schema.String
export const XFapiAuthDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiCustomerIpAddressParamsSchema = Schema.String
export const XFapiInteractionIdParamsSchema = Schema.String
export const XIdempotencyKeyParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?!\s)(.*)(\S)$/),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
)
export const XJwsSignatureParamsSchema = Schema.String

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
    'application/jose+jwe': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWriteFundsConfirmationResponse1Schema },
  },
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticConsentResponse5Schema },
  },
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticResponse5Schema },
    'application/json': { schema: OBWriteDomesticResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticResponse5Schema },
  },
  description: 'Domestic Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticScheduledPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
  },
  description: 'Domestic Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledResponse5Schema },
  },
  description: 'Domestic Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticStandingOrderConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
    'application/json': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
    'application/json; charset=utf-8': {
      schema: OBWriteDomesticStandingOrderConsentResponse6Schema,
    },
  },
  description: 'Domestic Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/json': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticStandingOrderResponse6Schema },
  },
  description: 'Domestic Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: FileSchema },
    'application/json': { schema: FileSchema },
    'application/json; charset=utf-8': { schema: FileSchema },
  },
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteFileConsentResponse4Schema },
    'application/json': { schema: OBWriteFileConsentResponse4Schema },
    'application/json; charset=utf-8': { schema: OBWriteFileConsentResponse4Schema },
  },
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200FilePaymentsFilePaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteFileResponse3Schema },
    'application/json': { schema: OBWriteFileResponse3Schema },
    'application/json; charset=utf-8': { schema: OBWriteFileResponse3Schema },
  },
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200FilePaymentsFilePaymentIdReportFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: FileSchema },
    'application/json': { schema: FileSchema },
    'application/json; charset=utf-8': { schema: FileSchema },
  },
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWriteFundsConfirmationResponse1Schema },
  },
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/json': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalConsentResponse6Schema },
  },
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalResponse5Schema },
    'application/json': { schema: OBWriteInternationalResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalResponse5Schema },
  },
  description: 'International Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json; charset=utf-8': { schema: OBWriteFundsConfirmationResponse1Schema },
  },
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
    'application/json': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalScheduledConsentResponse6Schema,
    },
  },
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse =
  {
    content: {
      'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
    },
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        schema: Schema.String,
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: Schema.String,
      },
    },
  }
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/json': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalScheduledResponse6Schema },
  },
  description: 'International Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalStandingOrderConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
    'application/json': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalStandingOrderConsentResponse7Schema,
    },
  },
  description: 'International Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse =
  {
    content: {
      'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
    },
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        schema: Schema.String,
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: Schema.String,
      },
    },
  }
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/json': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalStandingOrderResponse7Schema },
  },
  description: 'International Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201DomesticPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticConsentResponse5Schema },
  },
  description: 'Domestic Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201DomesticPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticResponse5Schema },
    'application/json': { schema: OBWriteDomesticResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticResponse5Schema },
  },
  description: 'Domestic Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201DomesticScheduledPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
  },
  description: 'Domestic Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201DomesticScheduledPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledResponse5Schema },
  },
  description: 'Domestic Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201DomesticStandingOrderConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
    'application/json': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
    'application/json; charset=utf-8': {
      schema: OBWriteDomesticStandingOrderConsentResponse6Schema,
    },
  },
  description: 'Domestic Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201DomesticStandingOrdersCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/json': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/json; charset=utf-8': { schema: OBWriteDomesticStandingOrderResponse6Schema },
  },
  description: 'Domestic Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201FilePaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteFileConsentResponse4Schema },
    'application/json': { schema: OBWriteFileConsentResponse4Schema },
    'application/json; charset=utf-8': { schema: OBWriteFileConsentResponse4Schema },
  },
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201FilePaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteFileResponse3Schema },
    'application/json': { schema: OBWriteFileResponse3Schema },
    'application/json; charset=utf-8': { schema: OBWriteFileResponse3Schema },
  },
  description: 'File Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201InternationalPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/json': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalConsentResponse6Schema },
  },
  description: 'International Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201InternationalPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalResponse5Schema },
    'application/json': { schema: OBWriteInternationalResponse5Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalResponse5Schema },
  },
  description: 'International Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201InternationalScheduledPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
    'application/json': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalScheduledConsentResponse6Schema,
    },
  },
  description: 'International Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201InternationalScheduledPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/json': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalScheduledResponse6Schema },
  },
  description: 'International Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201InternationalStandingOrderConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
    'application/json': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalStandingOrderConsentResponse7Schema,
    },
  },
  description: 'International Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _201InternationalStandingOrdersCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/json': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/json; charset=utf-8': { schema: OBWriteInternationalStandingOrderResponse7Schema },
  },
  description: 'International Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _400ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
  },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _403ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
  },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _500ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
  },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: Schema.String,
    },
  },
}

export const postDomesticPaymentConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteDomesticConsent4Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema),
})

export const getDomesticPaymentConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema),
})

export const getDomesticPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema),
})

export const postDomesticPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteDomestic2Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticResponse5Schema),
})

export const getDomesticPaymentsDomesticPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticPaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteDomesticResponse5Schema),
})

export const getDomesticPaymentsDomesticPaymentIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticPaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const postDomesticScheduledPaymentConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsent4Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema),
})

export const getDomesticScheduledPaymentConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema),
})

export const postDomesticScheduledPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteDomesticScheduled2Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema),
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema),
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-auth-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
        authorization: Schema.String,
        'x-customer-user-agent': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
  })

export const postDomesticStandingOrderConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsent5Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema),
})

export const getDomesticStandingOrderConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema),
})

export const postDomesticStandingOrdersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrder3Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema),
})

export const getDomesticStandingOrdersDomesticStandingOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticStandingOrderId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema),
})

export const getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticStandingOrderId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const postFilePaymentConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteFileConsent3Schema),
  response: Schema.toStandardSchemaV1(OBWriteFileConsentResponse4Schema),
})

export const getFilePaymentConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteFileConsentResponse4Schema),
})

export const getFilePaymentConsentsConsentIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const postFilePaymentConsentsConsentIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FileSchema),
})

export const postFilePaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteFile2Schema),
  response: Schema.toStandardSchemaV1(OBWriteFileResponse3Schema),
})

export const getFilePaymentsFilePaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteFileResponse3Schema),
})

export const getFilePaymentsFilePaymentIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const getFilePaymentsFilePaymentIdReportFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const postInternationalPaymentConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteInternationalConsent5Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema),
})

export const getInternationalPaymentConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema),
})

export const getInternationalPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema),
})

export const postInternationalPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteInternational3Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalResponse5Schema),
})

export const getInternationalPaymentsInternationalPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ InternationalPaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteInternationalResponse5Schema),
})

export const getInternationalPaymentsInternationalPaymentIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ InternationalPaymentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const postInternationalScheduledPaymentConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsent5Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema),
})

export const getInternationalScheduledPaymentConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema),
})

export const getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-auth-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
        authorization: Schema.String,
        'x-customer-user-agent': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema),
  })

export const postInternationalScheduledPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteInternationalScheduled3Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema),
})

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalScheduledPaymentId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-auth-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
        authorization: Schema.String,
        'x-customer-user-agent': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema),
  })

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalScheduledPaymentId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-auth-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
        authorization: Schema.String,
        'x-customer-user-agent': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
  })

export const postInternationalStandingOrderConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsent6Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema),
})

export const getInternationalStandingOrderConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema),
})

export const postInternationalStandingOrdersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrder4Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema),
})

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalStandingOrderPaymentId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-auth-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
        authorization: Schema.String,
        'x-customer-user-agent': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema),
  })

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalStandingOrderPaymentId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-auth-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
        authorization: Schema.String,
        'x-customer-user-agent': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
  })
