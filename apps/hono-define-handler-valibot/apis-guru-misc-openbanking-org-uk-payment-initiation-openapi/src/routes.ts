import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActiveOrHistoricCurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
  v.description(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  ),
)

export type ActiveOrHistoricCurrencyCode = v.InferOutput<typeof ActiveOrHistoricCurrencyCodeSchema>

export const BuildingNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description('Number that identifies the position of a building on a street.'),
)

export type BuildingNumber = v.InferOutput<typeof BuildingNumberSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
  v.description('Nation with its own government.'),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description('Identifies a subdivision of a country such as state, region, county.'),
)

export type CountrySubDivision = v.InferOutput<typeof CountrySubDivisionSchema>

export const DepartmentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Identification of a division of a large organisation or building.'),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const FileSchema = v.partial(v.strictObject({}))

export type File = v.InferOutput<typeof FileSchema>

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

export const Identification0Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  ),
)

export type Identification0 = v.InferOutput<typeof Identification0Schema>

export const Identification1Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description(
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
  ),
)

export type Identification1 = v.InferOutput<typeof Identification1Schema>

export const LinksSchema = v.pipe(
  v.strictObject({
    First: v.optional(v.pipe(v.string(), v.url())),
    Last: v.optional(v.pipe(v.string(), v.url())),
    Next: v.optional(v.pipe(v.string(), v.url())),
    Prev: v.optional(v.pipe(v.string(), v.url())),
    Self: v.pipe(v.string(), v.url()),
  }),
  v.description('Links relevant to the payload'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.strictObject({
      FirstAvailableDateTime: ISODateTimeSchema,
      LastAvailableDateTime: ISODateTimeSchema,
      TotalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description('Meta Data relevant to the payload'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description(
    'Name by which an agent is known and which is usually used to identify that agent.',
  ),
)

export type Name = v.InferOutput<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)),
  v.description(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  ),
)

export type OBActiveCurrencyAndAmountSimpleType = v.InferOutput<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = v.pipe(
  v.strictObject({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  }),
  v.description('Amount of money associated with the charge type.'),
)

export type OBActiveOrHistoricCurrencyAndAmount = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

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

export const OBExternalAccountIdentification4CodeSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the identification scheme, in a coded form as published in an external list.',
  ),
)

export type OBExternalAccountIdentification4Code = v.InferOutput<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const OBCashAccountCreditor3Schema = v.object({
  Identification: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description(
      'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    ),
  ),
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  SecondaryIdentification: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(34)),
      v.description(
        'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
      ),
    ),
  ),
})

export type OBCashAccountCreditor3 = v.InferOutput<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = v.pipe(
  v.partial(
    v.object({
      Identification: v.pipe(
        v.string(),
        v.description(
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description(
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
        ),
      ),
      SchemeName: v.pipe(
        v.string(),
        v.description(
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBExternalAccountIdentification4Code',
        ),
      ),
      SecondaryIdentification: v.pipe(
        v.string(),
        v.description(
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
        ),
      ),
    }),
  ),
  v.description(
    '^ Only incuded in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  ),
)

export type OBCashAccountDebtor4 = v.InferOutput<typeof OBCashAccountDebtor4Schema>

export const OBChargeBearerType1CodeSchema = v.pipe(
  v.picklist(['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared']),
  v.description(
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  ),
)

export type OBChargeBearerType1Code = v.InferOutput<typeof OBChargeBearerType1CodeSchema>

export const OBError1Schema = v.pipe(
  v.strictObject({
    ErrorCode: v.pipe(
      v.string(),
      v.description('Low level textual error code, e.g., UK.OBIE.Field.Missing'),
    ),
    Message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description(
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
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
    Code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description('High level textual error code, to help categorize the errors.'),
    ),
    Errors: v.pipe(v.array(OBError1Schema), v.minLength(1)),
    Id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
        ),
      ),
    ),
    Message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description(
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
      ),
    ),
  }),
  v.description(
    'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  ),
)

export type OBErrorResponse1 = v.InferOutput<typeof OBErrorResponse1Schema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the identification scheme, in a coded form as published in an external list.',
  ),
)

export type OBExternalFinancialInstitutionIdentification4Code = v.InferOutput<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBExternalLocalInstrument1CodeSchema = v.pipe(
  v.string(),
  v.description(
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.',
  ),
)

export type OBExternalLocalInstrument1Code = v.InferOutput<
  typeof OBExternalLocalInstrument1CodeSchema
>

export const OBExternalPaymentChargeType1CodeSchema = v.pipe(
  v.string(),
  v.description('Charge type, in a coded form.'),
)

export type OBExternalPaymentChargeType1Code = v.InferOutput<
  typeof OBExternalPaymentChargeType1CodeSchema
>

export const PostCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description(
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  ),
)

export type PostCode = v.InferOutput<typeof PostCodeSchema>

export const StreetNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Name of a street or thoroughfare.'),
)

export type StreetName = v.InferOutput<typeof StreetNameSchema>

export const SubDepartmentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Identification of a sub-division of a large organisation or building.'),
)

export type SubDepartment = v.InferOutput<typeof SubDepartmentSchema>

export const TownNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description('Name of a built-up area, with defined boundaries, and a local government.'),
)

export type TownName = v.InferOutput<typeof TownNameSchema>

export const OBPostalAddress6Schema = v.pipe(
  v.partial(
    v.strictObject({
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
      AddressType: OBAddressTypeCodeSchema,
      BuildingNumber: BuildingNumberSchema,
      Country: CountryCodeSchema,
      CountrySubDivision: CountrySubDivisionSchema,
      Department: DepartmentSchema,
      PostCode: PostCodeSchema,
      StreetName: StreetNameSchema,
      SubDepartment: SubDepartmentSchema,
      TownName: TownNameSchema,
    }),
  ),
  v.description(
    'Information that locates and identifies a specific address, as defined by postal services.',
  ),
)

export type OBPostalAddress6 = v.InferOutput<typeof OBPostalAddress6Schema>

export const OBRisk1Schema = v.pipe(
  v.partial(
    v.strictObject({
      DeliveryAddress: v.pipe(
        v.strictObject({
          AddressLine: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                  v.description(
                    'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
                  ),
                ),
              ),
              v.minLength(0),
              v.maxLength(2),
            ),
          ),
          BuildingNumber: v.optional(BuildingNumberSchema),
          Country: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description('Nation with its own government, occupying a particular territory.'),
          ),
          CountrySubDivision: v.optional(CountrySubDivisionSchema),
          PostCode: v.optional(PostCodeSchema),
          StreetName: v.optional(StreetNameSchema),
          TownName: TownNameSchema,
        }),
        v.description(
          'Information that locates and identifies a specific address, as defined by postal services or in free format text.',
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
      PaymentContextCode: v.pipe(
        v.picklist(['BillPayment', 'EcommerceGoods', 'EcommerceServices', 'Other', 'PartyToParty']),
        v.description('Specifies the payment context'),
      ),
    }),
  ),
  v.description(
    'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Payments.',
  ),
)

export type OBRisk1 = v.InferOutput<typeof OBRisk1Schema>

export const OBSCASupportData1Schema = v.pipe(
  v.partial(
    v.object({
      AppliedAuthenticationApproach: v.pipe(
        v.picklist(['CA', 'SCA']),
        v.description(
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP',
        ),
      ),
      ReferencePaymentOrderId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
        ),
      ),
      RequestedSCAExemptionType: v.pipe(
        v.picklist([
          'BillPayment',
          'ContactlessTravel',
          'EcommerceGoods',
          'EcommerceServices',
          'Kiosk',
          'Parking',
          'PartyToParty',
        ]),
        v.description(
          'This field allows a PISP to request specific SCA Exemption for a Payment Initiation',
        ),
      ),
    }),
  ),
  v.description('Supporting Data provided by TPP, when requesting SCA Exemption.'),
)

export type OBSCASupportData1 = v.InferOutput<typeof OBSCASupportData1Schema>

export const OBSupplementaryData1Schema = v.pipe(
  v.partial(v.looseObject({})),
  v.description(
    'Additional information that can not be captured in the structured fields and/or any other specific block.',
  ),
)

export type OBSupplementaryData1 = v.InferOutput<typeof OBSupplementaryData1Schema>

export const SecondaryIdentificationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
  v.description(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  ),
)

export type SecondaryIdentification = v.InferOutput<typeof SecondaryIdentificationSchema>

export const OBWriteDomestic2Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomestic2 = v.InferOutput<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticConsent4 = v.InferOutput<typeof OBWriteDomesticConsent4Schema>

export const OBWriteDomesticConsentResponse5Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected']),
      v.description('Specifies the status of consent resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticConsentResponse5 = v.InferOutput<
  typeof OBWriteDomesticConsentResponse5Schema
>

export const OBWriteDomesticResponse5Schema = v.strictObject({
  Data: v.strictObject({
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    DomesticPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          Status: v.pipe(
            v.picklist(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Refund: v.optional(
      v.pipe(
        v.strictObject({
          Account: v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                v.description(
                  'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify an account.'),
          ),
        }),
        v.description(
          'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
        ),
      ),
    ),
    Status: v.pipe(
      v.picklist([
        'AcceptedCreditSettlementCompleted',
        'AcceptedSettlementCompleted',
        'AcceptedSettlementInProcess',
        'AcceptedWithoutPosting',
        'Pending',
        'Rejected',
      ]),
      v.description('Specifies the status of the payment information group.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticResponse5 = v.InferOutput<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticScheduled2 = v.InferOutput<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticScheduledConsent4 = v.InferOutput<
  typeof OBWriteDomesticScheduledConsent4Schema
>

export const OBWriteDomesticScheduledConsentResponse5Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected']),
      v.description('Specifies the status of consent resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticScheduledConsentResponse5 = v.InferOutput<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const OBWriteDomesticScheduledResponse5Schema = v.strictObject({
  Data: v.strictObject({
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    DomesticScheduledPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress6Schema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          Status: v.pipe(
            v.picklist(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Refund: v.optional(
      v.pipe(
        v.strictObject({
          Account: v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                v.description(
                  'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify an account.'),
          ),
        }),
        v.description(
          'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
        ),
      ),
    ),
    Status: v.pipe(
      v.picklist(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending']),
      v.description('Specifies the status of the payment order resource.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticScheduledResponse5 = v.InferOutput<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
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
              'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticStandingOrder3 = v.InferOutput<
  typeof OBWriteDomesticStandingOrder3Schema
>

export const OBWriteDomesticStandingOrderConsent5Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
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
              'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticStandingOrderConsent5 = v.InferOutput<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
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
              'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected']),
      v.description('Specifies the status of consent resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticStandingOrderConsentResponse6 = v.InferOutput<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

export const OBWriteDomesticStandingOrderResponse6Schema = v.strictObject({
  Data: v.strictObject({
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    DomesticStandingOrderId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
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
              'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          Status: v.pipe(
            v.picklist(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Refund: v.optional(
      v.pipe(
        v.strictObject({
          Account: v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                v.description(
                  'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify an account.'),
          ),
        }),
        v.description(
          'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
        ),
      ),
    ),
    Status: v.pipe(
      v.picklist(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending']),
      v.description('Specifies the status of the payment order resource.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticStandingOrderResponse6 = v.InferOutput<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
  }),
})

export type OBWriteFile2 = v.InferOutput<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
})

export type OBWriteFileConsent3 = v.InferOutput<typeof OBWriteFileConsent3Schema>

export const OBWriteFileConsentResponse4Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    Initiation: v.pipe(
      v.strictObject({
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'AwaitingUpload', 'Consumed', 'Rejected']),
      v.description('Specifies the status of consent resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteFileConsentResponse4 = v.InferOutput<typeof OBWriteFileConsentResponse4Schema>

export const OBWriteFileResponse3Schema = v.strictObject({
  Data: v.strictObject({
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    FilePaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          Status: v.pipe(
            v.picklist(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Status: v.pipe(
      v.picklist(['InitiationCompleted', 'InitiationFailed', 'InitiationPending']),
      v.description('Specifies the status of the payment order resource.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteFileResponse3 = v.InferOutput<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = v.strictObject({
  Data: v.partial(
    v.strictObject({
      FundsAvailableResult: v.pipe(
        v.strictObject({
          FundsAvailable: v.pipe(
            v.boolean(),
            v.description(
              'Flag to indicate the availability of funds given the Amount in the consent request.',
            ),
          ),
          FundsAvailableDateTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time at which the funds availability check was generated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        }),
        v.description('Result of a funds availability check.'),
      ),
      SupplementaryData: OBSupplementaryData1Schema,
    }),
  ),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteFundsConfirmationResponse1 = v.InferOutput<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternational3 = v.InferOutput<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalConsent5 = v.InferOutput<typeof OBWriteInternationalConsent5Schema>

export const OBWriteInternationalConsentResponse6Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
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
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected']),
      v.description('Specifies the status of consent resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalConsentResponse6 = v.InferOutput<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = v.strictObject({
  Data: v.strictObject({
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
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
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
    InternationalPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          Status: v.pipe(
            v.picklist(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Refund: v.optional(
      v.strictObject({
        Account: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify an account.'),
        ),
        Agent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description(
              'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Set of elements used to identify a person or an organisation.'),
          ),
        ),
      }),
    ),
    Status: v.pipe(
      v.picklist([
        'AcceptedCreditSettlementCompleted',
        'AcceptedSettlementCompleted',
        'AcceptedSettlementInProcess',
        'AcceptedWithoutPosting',
        'Pending',
        'Rejected',
      ]),
      v.description('Specifies the status of the payment information group.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalResponse5 = v.InferOutput<
  typeof OBWriteInternationalResponse5Schema
>

export const OBWriteInternationalScheduled3Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalScheduled3 = v.InferOutput<
  typeof OBWriteInternationalScheduled3Schema
>

export const OBWriteInternationalScheduledConsent5Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalScheduledConsent5 = v.InferOutput<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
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
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected']),
      v.description('Specifies the status of consent resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalScheduledConsentResponse6 = v.InferOutput<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = v.strictObject({
  Data: v.strictObject({
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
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
                'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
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
        v.description(
          'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        RemittanceInformation: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Reference: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                  ),
                ),
                Unstructured: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                  ),
                ),
              }),
            ),
            v.description(
              "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
            ),
          ),
        ),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
    InternationalScheduledPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          Status: v.pipe(
            v.picklist(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Refund: v.optional(
      v.strictObject({
        Account: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify an account.'),
        ),
        Agent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description(
              'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Set of elements used to identify a person or an organisation.'),
          ),
        ),
      }),
    ),
    Status: v.pipe(
      v.picklist(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending']),
      v.description('Specifies the status of the payment order resource.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalScheduledResponse6 = v.InferOutput<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalStandingOrder4 = v.InferOutput<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalStandingOrderConsent6 = v.InferOutput<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = v.strictObject({
  Data: v.strictObject({
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected']),
      v.description('Specifies the status of resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalStandingOrderConsentResponse7 = v.InferOutput<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = v.strictObject({
  Data: v.strictObject({
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            ChargeBearer: OBChargeBearerType1CodeSchema,
            Type: OBExternalPaymentChargeType1CodeSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
    Initiation: v.pipe(
      v.strictObject({
        ChargeBearer: v.optional(OBChargeBearerType1CodeSchema),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-Z]{2,2}/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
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
              'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
        ),
        FirstPaymentDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
        Frequency: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
            ),
          ),
          v.description(
            'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        NumberOfPayments: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
            ),
          ),
        ),
        Purpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
            ),
          ),
        ),
        Reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
            ),
          ),
        ),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
    InternationalStandingOrderId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          Status: v.pipe(
            v.picklist(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Refund: v.optional(
      v.strictObject({
        Account: v.pipe(
          v.strictObject({
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify an account.'),
        ),
        Agent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Identification: Identification1Schema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress6Schema,
                SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
              }),
            ),
            v.description(
              'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                PostalAddress: OBPostalAddress6Schema,
              }),
            ),
            v.description('Set of elements used to identify a person or an organisation.'),
          ),
        ),
      }),
    ),
    Status: v.pipe(
      v.picklist(['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending']),
      v.description('Specifies the status of resource in code form.'),
    ),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalStandingOrderResponse7 = v.InferOutput<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetailsResponse1Schema = v.strictObject({
  Data: v.partial(
    v.strictObject({
      PaymentStatus: v.array(
        v.pipe(
          v.strictObject({
            PaymentTransactionId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210)),
              v.description(
                'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
              ),
            ),
            Status: v.pipe(
              v.picklist([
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
              ]),
              v.description('Status of a transfe, as assigned by the transaction administrator.'),
            ),
            StatusDetail: v.optional(
              v.pipe(
                v.strictObject({
                  LocalInstrument: v.optional(OBExternalLocalInstrument1CodeSchema),
                  Status: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
                    v.description(
                      'Status of a transfer, as assigned by the transaction administrator.',
                    ),
                  ),
                  StatusReason: v.optional(
                    v.pipe(
                      v.picklist([
                        'Cancelled',
                        'PendingFailingSettlement',
                        'PendingSettlement',
                        'Proprietary',
                        'ProprietaryRejection',
                        'Suspended',
                        'Unmatched',
                      ]),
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
                v.description('Payment status details as per underlying Payment Rail.'),
              ),
            ),
            StatusUpdateDateTime: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the status was assigned to the transfer.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          }),
          v.description('Payment status details.'),
        ),
      ),
    }),
  ),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWritePaymentDetailsResponse1 = v.InferOutput<
  typeof OBWritePaymentDetailsResponse1Schema
>

export const AuthorizationParamsSchema = v.string()
export const ConsentIdParamsSchema = v.string()
export const DomesticPaymentIdParamsSchema = v.string()
export const DomesticScheduledPaymentIdParamsSchema = v.string()
export const DomesticStandingOrderIdParamsSchema = v.string()
export const FilePaymentIdParamsSchema = v.string()
export const InternationalPaymentIdParamsSchema = v.string()
export const InternationalScheduledPaymentIdParamsSchema = v.string()
export const InternationalStandingOrderPaymentIdParamsSchema = v.string()
export const XCustomerUserAgentParamsSchema = v.string()
export const XFapiAuthDateParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiCustomerIpAddressParamsSchema = v.string()
export const XFapiInteractionIdParamsSchema = v.string()
export const XIdempotencyKeyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s)(.*)(\S)$/),
  v.maxCodePoints(40),
)
export const XJwsSignatureParamsSchema = v.string()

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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
        schema: v.string(),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
        schema: v.string(),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
    },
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
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: v.string(),
    },
  },
}

export const postDomesticPaymentConsentsHandler = defineHandler({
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
  }),
  json: OBWriteDomesticConsent4Schema,
  response: OBWriteDomesticConsentResponse5Schema,
})

export const getDomesticPaymentConsentsConsentIdHandler = defineHandler({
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
  }),
  response: OBWriteDomesticConsentResponse5Schema,
})

export const getDomesticPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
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
  }),
  response: OBWriteFundsConfirmationResponse1Schema,
})

export const postDomesticPaymentsHandler = defineHandler({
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
  }),
  json: OBWriteDomestic2Schema,
  response: OBWriteDomesticResponse5Schema,
})

export const getDomesticPaymentsDomesticPaymentIdHandler = defineHandler({
  param: v.object({ DomesticPaymentId: v.string() }),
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
  }),
  response: OBWriteDomesticResponse5Schema,
})

export const getDomesticPaymentsDomesticPaymentIdPaymentDetailsHandler = defineHandler({
  param: v.object({ DomesticPaymentId: v.string() }),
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
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const postDomesticScheduledPaymentConsentsHandler = defineHandler({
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
  }),
  json: OBWriteDomesticScheduledConsent4Schema,
  response: OBWriteDomesticScheduledConsentResponse5Schema,
})

export const getDomesticScheduledPaymentConsentsConsentIdHandler = defineHandler({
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
  }),
  response: OBWriteDomesticScheduledConsentResponse5Schema,
})

export const postDomesticScheduledPaymentsHandler = defineHandler({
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
  }),
  json: OBWriteDomesticScheduled2Schema,
  response: OBWriteDomesticScheduledResponse5Schema,
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdHandler = defineHandler({
  param: v.object({ DomesticScheduledPaymentId: v.string() }),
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
  }),
  response: OBWriteDomesticScheduledResponse5Schema,
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: v.object({ DomesticScheduledPaymentId: v.string() }),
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
    }),
    response: OBWritePaymentDetailsResponse1Schema,
  })

export const postDomesticStandingOrderConsentsHandler = defineHandler({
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
  }),
  json: OBWriteDomesticStandingOrderConsent5Schema,
  response: OBWriteDomesticStandingOrderConsentResponse6Schema,
})

export const getDomesticStandingOrderConsentsConsentIdHandler = defineHandler({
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
  }),
  response: OBWriteDomesticStandingOrderConsentResponse6Schema,
})

export const postDomesticStandingOrdersHandler = defineHandler({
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
  }),
  json: OBWriteDomesticStandingOrder3Schema,
  response: OBWriteDomesticStandingOrderResponse6Schema,
})

export const getDomesticStandingOrdersDomesticStandingOrderIdHandler = defineHandler({
  param: v.object({ DomesticStandingOrderId: v.string() }),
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
  }),
  response: OBWriteDomesticStandingOrderResponse6Schema,
})

export const getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsHandler = defineHandler({
  param: v.object({ DomesticStandingOrderId: v.string() }),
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
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const postFilePaymentConsentsHandler = defineHandler({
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
  }),
  json: OBWriteFileConsent3Schema,
  response: OBWriteFileConsentResponse4Schema,
})

export const getFilePaymentConsentsConsentIdHandler = defineHandler({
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
  }),
  response: OBWriteFileConsentResponse4Schema,
})

export const getFilePaymentConsentsConsentIdFileHandler = defineHandler({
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
  }),
  response: FileSchema,
})

export const postFilePaymentConsentsConsentIdFileHandler = defineHandler({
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
  }),
  json: FileSchema,
})

export const postFilePaymentsHandler = defineHandler({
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
  }),
  json: OBWriteFile2Schema,
  response: OBWriteFileResponse3Schema,
})

export const getFilePaymentsFilePaymentIdHandler = defineHandler({
  param: v.object({ FilePaymentId: v.string() }),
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
  }),
  response: OBWriteFileResponse3Schema,
})

export const getFilePaymentsFilePaymentIdPaymentDetailsHandler = defineHandler({
  param: v.object({ FilePaymentId: v.string() }),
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
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const getFilePaymentsFilePaymentIdReportFileHandler = defineHandler({
  param: v.object({ FilePaymentId: v.string() }),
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
  }),
  response: FileSchema,
})

export const postInternationalPaymentConsentsHandler = defineHandler({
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
  }),
  json: OBWriteInternationalConsent5Schema,
  response: OBWriteInternationalConsentResponse6Schema,
})

export const getInternationalPaymentConsentsConsentIdHandler = defineHandler({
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
  }),
  response: OBWriteInternationalConsentResponse6Schema,
})

export const getInternationalPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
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
  }),
  response: OBWriteFundsConfirmationResponse1Schema,
})

export const postInternationalPaymentsHandler = defineHandler({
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
  }),
  json: OBWriteInternational3Schema,
  response: OBWriteInternationalResponse5Schema,
})

export const getInternationalPaymentsInternationalPaymentIdHandler = defineHandler({
  param: v.object({ InternationalPaymentId: v.string() }),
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
  }),
  response: OBWriteInternationalResponse5Schema,
})

export const getInternationalPaymentsInternationalPaymentIdPaymentDetailsHandler = defineHandler({
  param: v.object({ InternationalPaymentId: v.string() }),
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
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const postInternationalScheduledPaymentConsentsHandler = defineHandler({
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
  }),
  json: OBWriteInternationalScheduledConsent5Schema,
  response: OBWriteInternationalScheduledConsentResponse6Schema,
})

export const getInternationalScheduledPaymentConsentsConsentIdHandler = defineHandler({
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
  }),
  response: OBWriteInternationalScheduledConsentResponse6Schema,
})

export const getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationHandler =
  defineHandler({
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
    }),
    response: OBWriteFundsConfirmationResponse1Schema,
  })

export const postInternationalScheduledPaymentsHandler = defineHandler({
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
  }),
  json: OBWriteInternationalScheduled3Schema,
  response: OBWriteInternationalScheduledResponse6Schema,
})

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdHandler =
  defineHandler({
    param: v.object({ InternationalScheduledPaymentId: v.string() }),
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
    }),
    response: OBWriteInternationalScheduledResponse6Schema,
  })

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: v.object({ InternationalScheduledPaymentId: v.string() }),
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
    }),
    response: OBWritePaymentDetailsResponse1Schema,
  })

export const postInternationalStandingOrderConsentsHandler = defineHandler({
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
  }),
  json: OBWriteInternationalStandingOrderConsent6Schema,
  response: OBWriteInternationalStandingOrderConsentResponse7Schema,
})

export const getInternationalStandingOrderConsentsConsentIdHandler = defineHandler({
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
  }),
  response: OBWriteInternationalStandingOrderConsentResponse7Schema,
})

export const postInternationalStandingOrdersHandler = defineHandler({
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
  }),
  json: OBWriteInternationalStandingOrder4Schema,
  response: OBWriteInternationalStandingOrderResponse7Schema,
})

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdHandler =
  defineHandler({
    param: v.object({ InternationalStandingOrderPaymentId: v.string() }),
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
    }),
    response: OBWriteInternationalStandingOrderResponse7Schema,
  })

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: v.object({ InternationalStandingOrderPaymentId: v.string() }),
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
    }),
    response: OBWritePaymentDetailsResponse1Schema,
  })
