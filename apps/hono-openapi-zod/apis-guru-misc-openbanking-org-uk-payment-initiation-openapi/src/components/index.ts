import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActiveOrHistoricCurrencyCodeSchema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .meta({
    description:
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  })
  .meta({ ref: 'ActiveOrHistoricCurrencyCode' })

export type ActiveOrHistoricCurrencyCode = z.infer<typeof ActiveOrHistoricCurrencyCodeSchema>

export const BuildingNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Number that identifies the position of a building on a street.' })
  .meta({ ref: 'BuildingNumber' })

export type BuildingNumber = z.infer<typeof BuildingNumberSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2,2}$/)
  .meta({ description: 'Nation with its own government.' })
  .meta({ ref: 'CountryCode' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Identifies a subdivision of a country such as state, region, county.' })
  .meta({ ref: 'CountrySubDivision' })

export type CountrySubDivision = z.infer<typeof CountrySubDivisionSchema>

export const DepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Identification of a division of a large organisation or building.' })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const FileSchema = z.strictObject({}).meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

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
  })
  .meta({ ref: 'Identification_0' })

export type Identification0 = z.infer<typeof Identification0Schema>

export const Identification1Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
  })
  .meta({ ref: 'Identification_1' })

export type Identification1 = z.infer<typeof Identification1Schema>

export const LinksSchema = z
  .strictObject({
    First: z.url().exactOptional(),
    Last: z.url().exactOptional(),
    Next: z.url().exactOptional(),
    Prev: z.url().exactOptional(),
    Self: z.url(),
  })
  .meta({ description: 'Links relevant to the payload' })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .strictObject({
    FirstAvailableDateTime: ISODateTimeSchema.exactOptional(),
    LastAvailableDateTime: ISODateTimeSchema.exactOptional(),
    TotalPages: z.int32().exactOptional(),
  })
  .meta({ description: 'Meta Data relevant to the payload' })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const NameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Name by which an agent is known and which is usually used to identify that agent.',
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = z
  .string()
  .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .meta({
    description:
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  })
  .meta({ ref: 'OBActiveCurrencyAndAmount_SimpleType' })

export type OBActiveCurrencyAndAmountSimpleType = z.infer<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = z
  .strictObject({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  })
  .meta({ description: 'Amount of money associated with the charge type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount' })

export type OBActiveOrHistoricCurrencyAndAmount = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBAddressTypeCodeSchema = z
  .enum([
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ])
  .meta({ description: 'Identifies the nature of the postal address.' })
  .meta({ ref: 'OBAddressTypeCode' })

export type OBAddressTypeCode = z.infer<typeof OBAddressTypeCodeSchema>

export const OBExternalAccountIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.',
  })
  .meta({ ref: 'OBExternalAccountIdentification4Code' })

export type OBExternalAccountIdentification4Code = z.infer<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const OBCashAccountCreditor3Schema = z
  .object({
    Identification: z
      .string()
      .max(256)
      .meta({
        description:
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      }),
    Name: z
      .string()
      .meta({
        description:
          'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: z
      .string()
      .max(34)
      .meta({
        description:
          'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBCashAccountCreditor3' })

export type OBCashAccountCreditor3 = z.infer<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = z
  .object({
    Identification: z
      .string()
      .meta({
        description:
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      })
      .exactOptional(),
    SchemeName: z
      .string()
      .meta({
        description:
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBExternalAccountIdentification4Code',
      })
      .exactOptional(),
    SecondaryIdentification: z
      .string()
      .meta({
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '^ Only incuded in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  })
  .meta({ ref: 'OBCashAccountDebtor4' })

export type OBCashAccountDebtor4 = z.infer<typeof OBCashAccountDebtor4Schema>

export const OBChargeBearerType1CodeSchema = z
  .enum(['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared'])
  .meta({
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  })
  .meta({ ref: 'OBChargeBearerType1Code' })

export type OBChargeBearerType1Code = z.infer<typeof OBChargeBearerType1CodeSchema>

export const OBError1Schema = z
  .strictObject({
    ErrorCode: z
      .string()
      .meta({ description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing' }),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
      }),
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
    Code: z
      .string()
      .min(1)
      .max(40)
      .meta({ description: 'High level textual error code, to help categorize the errors.' }),
    Errors: z.array(OBError1Schema).min(1),
    Id: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      })
      .exactOptional(),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
      }),
  })
  .meta({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })
  .meta({ ref: 'OBErrorResponse1' })

export type OBErrorResponse1 = z.infer<typeof OBErrorResponse1Schema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.',
  })
  .meta({ ref: 'OBExternalFinancialInstitutionIdentification4Code' })

export type OBExternalFinancialInstitutionIdentification4Code = z.infer<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBExternalLocalInstrument1CodeSchema = z
  .string()
  .meta({
    description:
      'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.',
  })
  .meta({ ref: 'OBExternalLocalInstrument1Code' })

export type OBExternalLocalInstrument1Code = z.infer<typeof OBExternalLocalInstrument1CodeSchema>

export const OBExternalPaymentChargeType1CodeSchema = z
  .string()
  .meta({ description: 'Charge type, in a coded form.' })
  .meta({ ref: 'OBExternalPaymentChargeType1Code' })

export type OBExternalPaymentChargeType1Code = z.infer<
  typeof OBExternalPaymentChargeType1CodeSchema
>

export const PostCodeSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  })
  .meta({ ref: 'PostCode' })

export type PostCode = z.infer<typeof PostCodeSchema>

export const StreetNameSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Name of a street or thoroughfare.' })
  .meta({ ref: 'StreetName' })

export type StreetName = z.infer<typeof StreetNameSchema>

export const SubDepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Identification of a sub-division of a large organisation or building.' })
  .meta({ ref: 'SubDepartment' })

export type SubDepartment = z.infer<typeof SubDepartmentSchema>

export const TownNameSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description: 'Name of a built-up area, with defined boundaries, and a local government.',
  })
  .meta({ ref: 'TownName' })

export type TownName = z.infer<typeof TownNameSchema>

export const OBPostalAddress6Schema = z
  .strictObject({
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
    AddressType: OBAddressTypeCodeSchema.exactOptional(),
    BuildingNumber: BuildingNumberSchema.exactOptional(),
    Country: CountryCodeSchema.exactOptional(),
    CountrySubDivision: CountrySubDivisionSchema.exactOptional(),
    Department: DepartmentSchema.exactOptional(),
    PostCode: PostCodeSchema.exactOptional(),
    StreetName: StreetNameSchema.exactOptional(),
    SubDepartment: SubDepartmentSchema.exactOptional(),
    TownName: TownNameSchema.exactOptional(),
  })
  .meta({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  })
  .meta({ ref: 'OBPostalAddress6' })

export type OBPostalAddress6 = z.infer<typeof OBPostalAddress6Schema>

export const OBRisk1Schema = z
  .strictObject({
    DeliveryAddress: z
      .strictObject({
        AddressLine: z
          .array(
            z
              .string()
              .min(1)
              .max(70)
              .meta({
                description:
                  'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
              }),
          )
          .min(0)
          .max(2)
          .exactOptional(),
        BuildingNumber: BuildingNumberSchema.exactOptional(),
        Country: z
          .string()
          .regex(/^[A-Z]{2,2}$/)
          .meta({
            description: 'Nation with its own government, occupying a particular territory.',
          }),
        CountrySubDivision: CountrySubDivisionSchema.exactOptional(),
        PostCode: PostCodeSchema.exactOptional(),
        StreetName: StreetNameSchema.exactOptional(),
        TownName: TownNameSchema,
      })
      .meta({
        description:
          'Information that locates and identifies a specific address, as defined by postal services or in free format text.',
      })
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
    MerchantCustomerIdentification: z
      .string()
      .min(1)
      .max(70)
      .meta({ description: 'The unique customer identifier of the PSU with the merchant.' })
      .exactOptional(),
    PaymentContextCode: z
      .enum(['BillPayment', 'EcommerceGoods', 'EcommerceServices', 'Other', 'PartyToParty'])
      .meta({ description: 'Specifies the payment context' })
      .exactOptional(),
  })
  .meta({
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Payments.',
  })
  .meta({ ref: 'OBRisk1' })

export type OBRisk1 = z.infer<typeof OBRisk1Schema>

export const OBSCASupportData1Schema = z
  .object({
    AppliedAuthenticationApproach: z
      .enum(['CA', 'SCA'])
      .meta({
        description:
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP',
      })
      .exactOptional(),
    ReferencePaymentOrderId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
      })
      .exactOptional(),
    RequestedSCAExemptionType: z
      .enum([
        'BillPayment',
        'ContactlessTravel',
        'EcommerceGoods',
        'EcommerceServices',
        'Kiosk',
        'Parking',
        'PartyToParty',
      ])
      .meta({
        description:
          'This field allows a PISP to request specific SCA Exemption for a Payment Initiation',
      })
      .exactOptional(),
  })
  .meta({ description: 'Supporting Data provided by TPP, when requesting SCA Exemption.' })
  .meta({ ref: 'OBSCASupportData1' })

export type OBSCASupportData1 = z.infer<typeof OBSCASupportData1Schema>

export const OBSupplementaryData1Schema = z
  .looseObject({})
  .meta({
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  })
  .meta({ ref: 'OBSupplementaryData1' })

export type OBSupplementaryData1 = z.infer<typeof OBSupplementaryData1Schema>

export const SecondaryIdentificationSchema = z
  .string()
  .min(1)
  .max(34)
  .meta({
    description:
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  })
  .meta({ ref: 'SecondaryIdentification' })

export type SecondaryIdentification = z.infer<typeof SecondaryIdentificationSchema>

export const OBWriteDomestic2Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomestic2' })

export type OBWriteDomestic2 = z.infer<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticConsent4' })

export type OBWriteDomesticConsent4 = z.infer<typeof OBWriteDomesticConsent4Schema>

export const OBWriteDomesticConsentResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'])
        .meta({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticConsentResponse5' })

export type OBWriteDomesticConsentResponse5 = z.infer<typeof OBWriteDomesticConsentResponse5Schema>

export const OBWriteDomesticResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      DomesticPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
        }),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
      MultiAuthorisation: z
        .strictObject({
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          Status: z
            .enum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Refund: z
        .strictObject({
          Account: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify an account.' }),
        })
        .meta({
          description:
            'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
        })
        .exactOptional(),
      Status: z
        .enum([
          'AcceptedCreditSettlementCompleted',
          'AcceptedSettlementCompleted',
          'AcceptedSettlementInProcess',
          'AcceptedWithoutPosting',
          'Pending',
          'Rejected',
        ])
        .meta({ description: 'Specifies the status of the payment information group.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticResponse5' })

export type OBWriteDomesticResponse5 = z.infer<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticScheduled2' })

export type OBWriteDomesticScheduled2 = z.infer<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticScheduledConsent4' })

export type OBWriteDomesticScheduledConsent4 = z.infer<
  typeof OBWriteDomesticScheduledConsent4Schema
>

export const OBWriteDomesticScheduledConsentResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'])
        .meta({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticScheduledConsentResponse5' })

export type OBWriteDomesticScheduledConsentResponse5 = z.infer<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const OBWriteDomesticScheduledResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      DomesticScheduledPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
        }),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress6Schema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
      MultiAuthorisation: z
        .strictObject({
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          Status: z
            .enum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Refund: z
        .strictObject({
          Account: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify an account.' }),
        })
        .meta({
          description:
            'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
        })
        .exactOptional(),
      Status: z
        .enum(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'])
        .meta({ description: 'Specifies the status of the payment order resource.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticScheduledResponse5' })

export type OBWriteDomesticScheduledResponse5 = z.infer<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          RecurringPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticStandingOrder3' })

export type OBWriteDomesticStandingOrder3 = z.infer<typeof OBWriteDomesticStandingOrder3Schema>

export const OBWriteDomesticStandingOrderConsent5Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          RecurringPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticStandingOrderConsent5' })

export type OBWriteDomesticStandingOrderConsent5 = z.infer<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          RecurringPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'])
        .meta({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticStandingOrderConsentResponse6' })

export type OBWriteDomesticStandingOrderConsentResponse6 = z.infer<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

export const OBWriteDomesticStandingOrderResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      DomesticStandingOrderId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
        }),
      Initiation: z
        .strictObject({
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          RecurringPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
      MultiAuthorisation: z
        .strictObject({
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          Status: z
            .enum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Refund: z
        .strictObject({
          Account: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify an account.' }),
        })
        .meta({
          description:
            'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
        })
        .exactOptional(),
      Status: z
        .enum(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'])
        .meta({ description: 'Specifies the status of the payment order resource.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticStandingOrderResponse6' })

export type OBWriteDomesticStandingOrderResponse6 = z.infer<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
    }),
  })
  .meta({ ref: 'OBWriteFile2' })

export type OBWriteFile2 = z.infer<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
  })
  .meta({ ref: 'OBWriteFileConsent3' })

export type OBWriteFileConsent3 = z.infer<typeof OBWriteFileConsent3Schema>

export const OBWriteFileConsentResponse4Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      Initiation: z
        .strictObject({
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'AwaitingUpload', 'Consumed', 'Rejected'])
        .meta({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteFileConsentResponse4' })

export type OBWriteFileConsentResponse4 = z.infer<typeof OBWriteFileConsentResponse4Schema>

export const OBWriteFileResponse3Schema = z
  .strictObject({
    Data: z.strictObject({
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      FilePaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
        }),
      Initiation: z
        .strictObject({
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
      MultiAuthorisation: z
        .strictObject({
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          Status: z
            .enum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Status: z
        .enum(['InitiationCompleted', 'InitiationFailed', 'InitiationPending'])
        .meta({ description: 'Specifies the status of the payment order resource.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteFileResponse3' })

export type OBWriteFileResponse3 = z.infer<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = z
  .strictObject({
    Data: z.strictObject({
      FundsAvailableResult: z
        .strictObject({
          FundsAvailable: z
            .boolean()
            .meta({
              description:
                'Flag to indicate the availability of funds given the Amount in the consent request.',
            }),
          FundsAvailableDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the funds availability check was generated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
        })
        .meta({ description: 'Result of a funds availability check.' })
        .exactOptional(),
      SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteFundsConfirmationResponse1' })

export type OBWriteFundsConfirmationResponse1 = z.infer<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternational3' })

export type OBWriteInternational3 = z.infer<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalConsent5' })

export type OBWriteInternationalConsent5 = z.infer<typeof OBWriteInternationalConsent5Schema>

export const OBWriteInternationalConsentResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'])
        .meta({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalConsentResponse6' })

export type OBWriteInternationalConsentResponse6 = z.infer<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
      InternationalPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
        }),
      MultiAuthorisation: z
        .strictObject({
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          Status: z
            .enum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Refund: z
        .strictObject({
          Account: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify an account.' }),
          Agent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({
              description:
                'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Set of elements used to identify a person or an organisation.' })
            .exactOptional(),
        })
        .exactOptional(),
      Status: z
        .enum([
          'AcceptedCreditSettlementCompleted',
          'AcceptedSettlementCompleted',
          'AcceptedSettlementInProcess',
          'AcceptedWithoutPosting',
          'Pending',
          'Rejected',
        ])
        .meta({ description: 'Specifies the status of the payment information group.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalResponse5' })

export type OBWriteInternationalResponse5 = z.infer<typeof OBWriteInternationalResponse5Schema>

export const OBWriteInternationalScheduled3Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalScheduled3' })

export type OBWriteInternationalScheduled3 = z.infer<typeof OBWriteInternationalScheduled3Schema>

export const OBWriteInternationalScheduledConsent5Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalScheduledConsent5' })

export type OBWriteInternationalScheduledConsent5 = z.infer<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'])
        .meta({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalScheduledConsentResponse6' })

export type OBWriteInternationalScheduledConsentResponse6 = z.infer<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorAgent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          ExchangeRateInformation: z
            .strictObject({
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          RemittanceInformation: z
            .strictObject({
              Reference: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                })
                .exactOptional(),
              Unstructured: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
      InternationalScheduledPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
        }),
      MultiAuthorisation: z
        .strictObject({
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          Status: z
            .enum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Refund: z
        .strictObject({
          Account: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify an account.' }),
          Agent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({
              description:
                'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(140)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Set of elements used to identify a person or an organisation.' })
            .exactOptional(),
        })
        .exactOptional(),
      Status: z
        .enum(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'])
        .meta({ description: 'Specifies the status of the payment order resource.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalScheduledResponse6' })

export type OBWriteInternationalScheduledResponse6 = z.infer<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          CreditorAgent: z
            .strictObject({
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalStandingOrder4' })

export type OBWriteInternationalStandingOrder4 = z.infer<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          CreditorAgent: z
            .strictObject({
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalStandingOrderConsent6' })

export type OBWriteInternationalStandingOrderConsent6 = z.infer<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = z
  .strictObject({
    Data: z.strictObject({
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          CreditorAgent: z
            .strictObject({
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'])
        .meta({ description: 'Specifies the status of resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalStandingOrderConsentResponse7' })

export type OBWriteInternationalStandingOrderConsentResponse7 = z.infer<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = z
  .strictObject({
    Data: z.strictObject({
      Charges: z
        .array(
          z
            .strictObject({
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              ChargeBearer: OBChargeBearerType1CodeSchema,
              Type: OBExternalPaymentChargeType1CodeSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
      Initiation: z
        .strictObject({
          ChargeBearer: OBChargeBearerType1CodeSchema.exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          CreditorAgent: z
            .strictObject({
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DebtorAccount: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          DestinationCountryCode: z
            .string()
            .regex(/[A-Z]{2,2}/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          FinalPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          FirstPaymentDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          Frequency: z
            .string()
            .regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            )
            .meta({
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          NumberOfPayments: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            })
            .exactOptional(),
          Purpose: z
            .string()
            .min(1)
            .max(4)
            .meta({
              description:
                'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            })
            .exactOptional(),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            })
            .exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
      InternationalStandingOrderId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
        }),
      MultiAuthorisation: z
        .strictObject({
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          Status: z
            .enum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Refund: z
        .strictObject({
          Account: z
            .strictObject({
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify an account.' }),
          Agent: z
            .strictObject({
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
              SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
            })
            .meta({
              description:
                'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              PostalAddress: OBPostalAddress6Schema.exactOptional(),
            })
            .meta({ description: 'Set of elements used to identify a person or an organisation.' })
            .exactOptional(),
        })
        .exactOptional(),
      Status: z
        .enum(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'])
        .meta({ description: 'Specifies the status of resource in code form.' }),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalStandingOrderResponse7' })

export type OBWriteInternationalStandingOrderResponse7 = z.infer<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetailsResponse1Schema = z
  .strictObject({
    Data: z.strictObject({
      PaymentStatus: z
        .array(
          z
            .strictObject({
              PaymentTransactionId: z
                .string()
                .min(1)
                .max(210)
                .meta({
                  description:
                    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
                }),
              Status: z
                .enum([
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
                ])
                .meta({
                  description: 'Status of a transfe, as assigned by the transaction administrator.',
                }),
              StatusDetail: z
                .strictObject({
                  LocalInstrument: OBExternalLocalInstrument1CodeSchema.exactOptional(),
                  Status: z
                    .string()
                    .min(1)
                    .max(128)
                    .meta({
                      description:
                        'Status of a transfer, as assigned by the transaction administrator.',
                    }),
                  StatusReason: z
                    .enum([
                      'Cancelled',
                      'PendingFailingSettlement',
                      'PendingSettlement',
                      'Proprietary',
                      'ProprietaryRejection',
                      'Suspended',
                      'Unmatched',
                    ])
                    .meta({ description: 'Reason Code provided for the status of a transfer.' })
                    .exactOptional(),
                  StatusReasonDescription: z
                    .string()
                    .min(1)
                    .max(256)
                    .meta({ description: 'Reason provided for the status of a transfer.' })
                    .exactOptional(),
                })
                .meta({ description: 'Payment status details as per underlying Payment Rail.' })
                .exactOptional(),
              StatusUpdateDateTime: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Date and time at which the status was assigned to the transfer.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
            })
            .meta({ description: 'Payment status details.' }),
        )
        .exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWritePaymentDetailsResponse1' })

export type OBWritePaymentDetailsResponse1 = z.infer<typeof OBWritePaymentDetailsResponse1Schema>

export const AuthorizationParamsSchema = resolver(z.string())
export const ConsentIdParamsSchema = resolver(z.string())
export const DomesticPaymentIdParamsSchema = resolver(z.string())
export const DomesticScheduledPaymentIdParamsSchema = resolver(z.string())
export const DomesticStandingOrderIdParamsSchema = resolver(z.string())
export const FilePaymentIdParamsSchema = resolver(z.string())
export const InternationalPaymentIdParamsSchema = resolver(z.string())
export const InternationalScheduledPaymentIdParamsSchema = resolver(z.string())
export const InternationalStandingOrderPaymentIdParamsSchema = resolver(z.string())
export const XCustomerUserAgentParamsSchema = resolver(z.string())
export const XFapiAuthDateParamsSchema = resolver(
  z
    .string()
    .regex(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
    ),
)
export const XFapiCustomerIpAddressParamsSchema = resolver(z.string())
export const XFapiInteractionIdParamsSchema = resolver(z.string())
export const XIdempotencyKeyParamsSchema = resolver(
  z
    .string()
    .regex(/^(?!\s)(.*)(\S)$/)
    .max(40),
)
export const XJwsSignatureParamsSchema = resolver(z.string())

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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
        schema: resolver(z.string()),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
        schema: resolver(z.string()),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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
  content: {
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
  },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(z.string()),
    },
  },
}
