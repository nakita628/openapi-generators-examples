import { t } from 'elysia'

export const ActiveOrHistoricCurrencyCodeSchema = t.String({
  pattern: '^[A-Z]{3,3}$',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export const BuildingNumberSchema = t.String({
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the position of a building on a street.',
})

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government.',
})

export const CountrySubDivisionSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country such as state, region, county.',
})

export const DepartmentSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a division of a large organisation or building.',
})

export const FileSchema = t.Object({}, { additionalProperties: false })

export const ISODateTimeSchema = t.Date({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const Identification0Schema = t.String({
  minLength: 1,
  maxLength: 256,
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export const Identification1Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export const LinksSchema = t.Object(
  {
    First: t.Optional(t.String({ format: 'uri' })),
    Last: t.Optional(t.String({ format: 'uri' })),
    Next: t.Optional(t.String({ format: 'uri' })),
    Prev: t.Optional(t.String({ format: 'uri' })),
    Self: t.String({ format: 'uri' }),
  },
  { additionalProperties: false, description: 'Links relevant to the payload' },
)

export const MetaSchema = t.Object(
  {
    FirstAvailableDateTime: t.Optional(ISODateTimeSchema),
    LastAvailableDateTime: t.Optional(ISODateTimeSchema),
    TotalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    additionalProperties: false,
    title: 'MetaData',
    description: 'Meta Data relevant to the payload',
  },
)

export const NameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export const OBActiveCurrencyAndAmountSimpleTypeSchema = t.String({
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export const OBActiveOrHistoricCurrencyAndAmountSchema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  },
  { additionalProperties: false, description: 'Amount of money associated with the charge type.' },
)

export const OBAddressTypeCodeSchema = t.UnionEnum(
  [
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ],
  { description: 'Identifies the nature of the postal address.', default: undefined },
)

export const OBExternalAccountIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export const OBCashAccountCreditor3Schema = t.Object({
  Identification: t.String({
    maxLength: 256,
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: t.String({
    description:
      'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  }),
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  SecondaryIdentification: t.Optional(
    t.String({
      maxLength: 34,
      description:
        'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    }),
  ),
})

export const OBCashAccountDebtor4Schema = t.Object(
  {
    Identification: t.Optional(
      t.String({
        description:
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
      }),
    ),
    Name: t.Optional(
      t.String({
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    ),
    SchemeName: t.Optional(
      t.String({
        description:
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBExternalAccountIdentification4Code',
      }),
    ),
    SecondaryIdentification: t.Optional(
      t.String({
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
      }),
    ),
  },
  {
    description:
      '^ Only incuded in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  },
)

export const OBChargeBearerType1CodeSchema = t.UnionEnum(
  ['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared'],
  {
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
    default: undefined,
  },
)

export const OBError1Schema = t.Object(
  {
    ErrorCode: t.String({
      description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing',
    }),
    Message: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    }),
    Path: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: t.Optional(
      t.String({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  },
  { minProperties: 1, additionalProperties: false },
)

export const OBErrorResponse1Schema = t.Object(
  {
    Code: t.String({
      minLength: 1,
      maxLength: 40,
      description: 'High level textual error code, to help categorize the errors.',
    }),
    Errors: t.Array(OBError1Schema, { minItems: 1 }),
    Id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Message: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    }),
  },
  {
    additionalProperties: false,
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  },
)

export const OBExternalFinancialInstitutionIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export const OBExternalLocalInstrument1CodeSchema = t.String({
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.',
})

export const OBExternalPaymentChargeType1CodeSchema = t.String({
  description: 'Charge type, in a coded form.',
})

export const PostCodeSchema = t.String({
  minLength: 1,
  maxLength: 16,
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export const StreetNameSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Name of a street or thoroughfare.',
})

export const SubDepartmentSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a sub-division of a large organisation or building.',
})

export const TownNameSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export const OBPostalAddress6Schema = t.Object(
  {
    AddressLine: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 70,
          description:
            'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        }),
        { minItems: 0, maxItems: 7 },
      ),
    ),
    AddressType: t.Optional(OBAddressTypeCodeSchema),
    BuildingNumber: t.Optional(BuildingNumberSchema),
    Country: t.Optional(CountryCodeSchema),
    CountrySubDivision: t.Optional(CountrySubDivisionSchema),
    Department: t.Optional(DepartmentSchema),
    PostCode: t.Optional(PostCodeSchema),
    StreetName: t.Optional(StreetNameSchema),
    SubDepartment: t.Optional(SubDepartmentSchema),
    TownName: t.Optional(TownNameSchema),
  },
  {
    additionalProperties: false,
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  },
)

export const OBRisk1Schema = t.Object(
  {
    DeliveryAddress: t.Optional(
      t.Object(
        {
          AddressLine: t.Optional(
            t.Array(
              t.String({
                minLength: 1,
                maxLength: 70,
                description:
                  'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
              }),
              { minItems: 0, maxItems: 2 },
            ),
          ),
          BuildingNumber: t.Optional(BuildingNumberSchema),
          Country: t.String({
            pattern: '^[A-Z]{2,2}$',
            description: 'Nation with its own government, occupying a particular territory.',
          }),
          CountrySubDivision: t.Optional(CountrySubDivisionSchema),
          PostCode: t.Optional(PostCodeSchema),
          StreetName: t.Optional(StreetNameSchema),
          TownName: TownNameSchema,
        },
        {
          additionalProperties: false,
          description:
            'Information that locates and identifies a specific address, as defined by postal services or in free format text.',
        },
      ),
    ),
    MerchantCategoryCode: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantCustomerIdentification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        description: 'The unique customer identifier of the PSU with the merchant.',
      }),
    ),
    PaymentContextCode: t.Optional(
      t.UnionEnum(['BillPayment', 'EcommerceGoods', 'EcommerceServices', 'Other', 'PartyToParty'], {
        description: 'Specifies the payment context',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Payments.',
  },
)

export const OBSCASupportData1Schema = t.Object(
  {
    AppliedAuthenticationApproach: t.Optional(
      t.UnionEnum(['CA', 'SCA'], {
        description:
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP',
        default: undefined,
      }),
    ),
    ReferencePaymentOrderId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
      }),
    ),
    RequestedSCAExemptionType: t.Optional(
      t.UnionEnum(
        [
          'BillPayment',
          'ContactlessTravel',
          'EcommerceGoods',
          'EcommerceServices',
          'Kiosk',
          'Parking',
          'PartyToParty',
        ],
        {
          description:
            'This field allows a PISP to request specific SCA Exemption for a Payment Initiation',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Supporting Data provided by TPP, when requesting SCA Exemption.' },
)

export const OBSupplementaryData1Schema = t.Object(
  {},
  {
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export const SecondaryIdentificationSchema = t.String({
  minLength: 1,
  maxLength: 34,
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export const OBWriteDomestic2Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteDomesticConsent4Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticConsentResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'], {
          description: 'Specifies the status of consent resource in code form.',
          default: undefined,
        }),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        DomesticPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
        }),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: t.UnionEnum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: t.Optional(
          t.Object(
            {
              Account: t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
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
        Status: t.UnionEnum(
          [
            'AcceptedCreditSettlementCompleted',
            'AcceptedSettlementCompleted',
            'AcceptedSettlementInProcess',
            'AcceptedWithoutPosting',
            'Pending',
            'Rejected',
          ],
          {
            description: 'Specifies the status of the payment information group.',
            default: undefined,
          },
        ),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteDomesticScheduled2Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteDomesticScheduledConsent4Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticScheduledConsentResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'], {
          description: 'Specifies the status of consent resource in code form.',
          default: undefined,
        }),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticScheduledResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        DomesticScheduledPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
        }),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress6Schema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: t.UnionEnum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: t.Optional(
          t.Object(
            {
              Account: t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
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
        Status: t.UnionEnum(
          ['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'],
          {
            description: 'Specifies the status of the payment order resource.',
            default: undefined,
          },
        ),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteDomesticStandingOrder3Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            RecurringPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteDomesticStandingOrderConsent5Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            RecurringPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticStandingOrderConsentResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            RecurringPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'], {
          description: 'Specifies the status of consent resource in code form.',
          default: undefined,
        }),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticStandingOrderResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        DomesticStandingOrderId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
        }),
        Initiation: t.Object(
          {
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            RecurringPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: t.UnionEnum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: t.Optional(
          t.Object(
            {
              Account: t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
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
        Status: t.UnionEnum(
          ['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'],
          {
            description: 'Specifies the status of the payment order resource.',
            default: undefined,
          },
        ),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteFile2Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteFileConsent3Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const OBWriteFileConsentResponse4Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        Initiation: t.Object(
          {
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Status: t.UnionEnum(
          ['Authorised', 'AwaitingAuthorisation', 'AwaitingUpload', 'Consumed', 'Rejected'],
          {
            description: 'Specifies the status of consent resource in code form.',
            default: undefined,
          },
        ),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteFileResponse3Schema = t.Object(
  {
    Data: t.Object(
      {
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        FilePaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
        }),
        Initiation: t.Object(
          {
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: t.UnionEnum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Status: t.UnionEnum(['InitiationCompleted', 'InitiationFailed', 'InitiationPending'], {
          description: 'Specifies the status of the payment order resource.',
          default: undefined,
        }),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteFundsConfirmationResponse1Schema = t.Object(
  {
    Data: t.Object(
      {
        FundsAvailableResult: t.Optional(
          t.Object(
            {
              FundsAvailable: t.Boolean({
                description:
                  'Flag to indicate the availability of funds given the Amount in the consent request.',
              }),
              FundsAvailableDateTime: t.Date({
                description:
                  'Date and time at which the funds availability check was generated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            },
            { additionalProperties: false, description: 'Result of a funds availability check.' },
          ),
        ),
        SupplementaryData: t.Optional(OBSupplementaryData1Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternational3Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteInternationalConsent5Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalConsentResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              UnitCurrency: t.String({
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
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'], {
          description: 'Specifies the status of consent resource in code form.',
          default: undefined,
        }),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              UnitCurrency: t.String({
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
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        InternationalPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
        }),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: t.UnionEnum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: t.Optional(
          t.Object(
            {
              Account: t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
              Agent: t.Optional(
                t.Object(
                  {
                    Identification: t.Optional(Identification1Schema),
                    Name: t.Optional(NameSchema),
                    PostalAddress: t.Optional(OBPostalAddress6Schema),
                    SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  },
                ),
              ),
              Creditor: t.Optional(
                t.Object(
                  {
                    Name: t.Optional(
                      t.String({
                        minLength: 1,
                        maxLength: 140,
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: t.Optional(OBPostalAddress6Schema),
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
        Status: t.UnionEnum(
          [
            'AcceptedCreditSettlementCompleted',
            'AcceptedSettlementCompleted',
            'AcceptedSettlementInProcess',
            'AcceptedWithoutPosting',
            'Pending',
            'Rejected',
          ],
          {
            description: 'Specifies the status of the payment information group.',
            default: undefined,
          },
        ),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternationalScheduled3Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteInternationalScheduledConsent5Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalScheduledConsentResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              UnitCurrency: t.String({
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
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'], {
          description: 'Specifies the status of consent resource in code form.',
          default: undefined,
        }),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalScheduledResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              UnitCurrency: t.String({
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
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  ContractIdentification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  UnitCurrency: t.String({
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
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: t.Object(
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
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: t.Optional(
              t.Object(
                {
                  Reference: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: t.Optional(
                    t.String({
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
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        InternationalScheduledPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
        }),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: t.UnionEnum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: t.Optional(
          t.Object(
            {
              Account: t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
              Agent: t.Optional(
                t.Object(
                  {
                    Identification: t.Optional(Identification1Schema),
                    Name: t.Optional(NameSchema),
                    PostalAddress: t.Optional(OBPostalAddress6Schema),
                    SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  },
                ),
              ),
              Creditor: t.Optional(
                t.Object(
                  {
                    Name: t.Optional(
                      t.String({
                        minLength: 1,
                        maxLength: 140,
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: t.Optional(OBPostalAddress6Schema),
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
        Status: t.UnionEnum(
          ['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'],
          {
            description: 'Specifies the status of the payment order resource.',
            default: undefined,
          },
        ),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrder4Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: t.Object(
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
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrderConsent6Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: t.Object(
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
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrderConsentResponse7Schema = t.Object(
  {
    Data: t.Object(
      {
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: t.Object(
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
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Consumed', 'Rejected'], {
          description: 'Specifies the status of resource in code form.',
          default: undefined,
        }),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrderResponse7Schema = t.Object(
  {
    Data: t.Object(
      {
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
        Initiation: t.Object(
          {
            ChargeBearer: t.Optional(OBChargeBearerType1CodeSchema),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress6Schema),
                  SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: t.Optional(
              t.Date({
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: t.Date({
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: t.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: t.Object(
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
            NumberOfPayments: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        InternationalStandingOrderId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
        }),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              ExpirationDateTime: t.Optional(
                t.Date({
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: t.UnionEnum(['Authorised', 'AwaitingFurtherAuthorisation', 'Rejected'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: t.Optional(
          t.Object(
            {
              Account: t.Object(
                {
                  Identification: Identification0Schema,
                  Name: t.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
              Agent: t.Optional(
                t.Object(
                  {
                    Identification: t.Optional(Identification1Schema),
                    Name: t.Optional(NameSchema),
                    PostalAddress: t.Optional(OBPostalAddress6Schema),
                    SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  },
                ),
              ),
              Creditor: t.Optional(
                t.Object(
                  {
                    Name: t.Optional(
                      t.String({
                        minLength: 1,
                        maxLength: 350,
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: t.Optional(OBPostalAddress6Schema),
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
        Status: t.UnionEnum(
          ['Cancelled', 'InitiationCompleted', 'InitiationFailed', 'InitiationPending'],
          { description: 'Specifies the status of resource in code form.', default: undefined },
        ),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWritePaymentDetailsResponse1Schema = t.Object(
  {
    Data: t.Object(
      {
        PaymentStatus: t.Optional(
          t.Array(
            t.Object(
              {
                PaymentTransactionId: t.String({
                  minLength: 1,
                  maxLength: 210,
                  description:
                    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
                }),
                Status: t.UnionEnum(
                  [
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
                  ],
                  {
                    description:
                      'Status of a transfe, as assigned by the transaction administrator.',
                    default: undefined,
                  },
                ),
                StatusDetail: t.Optional(
                  t.Object(
                    {
                      LocalInstrument: t.Optional(OBExternalLocalInstrument1CodeSchema),
                      Status: t.String({
                        minLength: 1,
                        maxLength: 128,
                        description:
                          'Status of a transfer, as assigned by the transaction administrator.',
                      }),
                      StatusReason: t.Optional(
                        t.UnionEnum(
                          [
                            'Cancelled',
                            'PendingFailingSettlement',
                            'PendingSettlement',
                            'Proprietary',
                            'ProprietaryRejection',
                            'Suspended',
                            'Unmatched',
                          ],
                          {
                            description: 'Reason Code provided for the status of a transfer.',
                            default: undefined,
                          },
                        ),
                      ),
                      StatusReasonDescription: t.Optional(
                        t.String({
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
                StatusUpdateDateTime: t.Date({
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
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)
