import { t } from 'elysia'

export const ISODateTimeSchema = t.Date({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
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

export const OBFundsConfirmation1Schema = t.Object(
  {
    Data: t.Object({
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      InstructedAmount: t.Object(
        {
          Amount: t.String({
            pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
            description:
              'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          }),
          Currency: t.String({
            pattern: '^[A-Z]{3,3}$',
            description:
              'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
          }),
        },
        {
          description:
            'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
        },
      ),
      Reference: t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
    }),
  },
  { additionalProperties: false },
)

export const OBFundsConfirmationConsent1Schema = t.Object(
  {
    Data: t.Object({
      DebtorAccount: t.Object(
        {
          Identification: t.String({
            minLength: 1,
            maxLength: 256,
            description:
              'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          }),
          Name: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 350,
              description:
                'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
            }),
          ),
          SchemeName: t.String({
            description:
              'Name of the identification scheme, in a coded form as published in an external list.',
          }),
          SecondaryIdentification: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 34,
              description:
                'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
            }),
          ),
        },
        {
          description:
            'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
        },
      ),
      ExpirationDateTime: t.Optional(
        t.Date({
          description:
            'Specified date and time the funds confirmation authorisation will expire.\n If this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
  },
  { additionalProperties: false },
)

export const OBFundsConfirmationConsentResponse1Schema = t.Object(
  {
    Data: t.Object({
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned to identify the funds confirmation consent resource.',
      }),
      CreationDateTime: t.Date({
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
      DebtorAccount: t.Object(
        {
          Identification: t.String({
            minLength: 1,
            maxLength: 256,
            description:
              'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          }),
          Name: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 350,
              description:
                'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
            }),
          ),
          SchemeName: t.String({
            description:
              'Name of the identification scheme, in a coded form as published in an external list.',
          }),
          SecondaryIdentification: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 34,
              description:
                'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
            }),
          ),
        },
        {
          description:
            'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
        },
      ),
      ExpirationDateTime: t.Optional(
        t.Date({
          description:
            'Specified date and time the funds confirmation authorisation will expire.\nIf this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked'], {
        description: 'Specifies the status of consent resource in code form.',
        default: undefined,
      }),
      StatusUpdateDateTime: t.Date({
        description:
          'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBFundsConfirmationResponse1Schema = t.Object(
  {
    Data: t.Object({
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      CreationDateTime: t.Date({
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
      FundsAvailable: t.Boolean({
        description: 'Flag to indicate the result of a confirmation of funds check.',
      }),
      FundsConfirmationId: t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      }),
      InstructedAmount: t.Object(
        {
          Amount: t.String({
            pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
            description:
              'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          }),
          Currency: t.String({
            pattern: '^[A-Z]{3,3}$',
            description:
              'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
          }),
        },
        {
          description:
            'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
        },
      ),
      Reference: t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)
