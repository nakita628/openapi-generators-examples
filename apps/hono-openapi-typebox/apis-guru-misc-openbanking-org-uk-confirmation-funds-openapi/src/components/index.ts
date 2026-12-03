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

export const ISODateTimeSchema = Type.String({
  ref: 'ISODateTime',
  format: 'date-time',
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Static<typeof ISODateTimeSchema>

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

export const OBFundsConfirmation1Schema = Type.Object(
  {
    Data: Type.Object({
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      InstructedAmount: Type.Object(
        {
          Amount: Type.String({
            pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
            description:
              'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          }),
          Currency: Type.String({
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
      Reference: Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
    }),
  },
  { ref: 'OBFundsConfirmation1', additionalProperties: false },
)

export type OBFundsConfirmation1 = Static<typeof OBFundsConfirmation1Schema>

export const OBFundsConfirmationConsent1Schema = Type.Object(
  {
    Data: Type.Object({
      DebtorAccount: Type.Object(
        {
          Identification: Type.String({
            minLength: 1,
            maxLength: 256,
            description:
              'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          }),
          Name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 350,
              description:
                'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
            }),
          ),
          SchemeName: Type.String({
            description:
              'Name of the identification scheme, in a coded form as published in an external list.',
          }),
          SecondaryIdentification: Type.Optional(
            Type.String({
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
      ExpirationDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the funds confirmation authorisation will expire.\n If this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
  },
  { ref: 'OBFundsConfirmationConsent1', additionalProperties: false },
)

export type OBFundsConfirmationConsent1 = Static<typeof OBFundsConfirmationConsent1Schema>

export const OBFundsConfirmationConsentResponse1Schema = Type.Object(
  {
    Data: Type.Object({
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned to identify the funds confirmation consent resource.',
      }),
      CreationDateTime: Type.String({
        format: 'date-time',
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
      DebtorAccount: Type.Object(
        {
          Identification: Type.String({
            minLength: 1,
            maxLength: 256,
            description:
              'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          }),
          Name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 350,
              description:
                'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
            }),
          ),
          SchemeName: Type.String({
            description:
              'Name of the identification scheme, in a coded form as published in an external list.',
          }),
          SecondaryIdentification: Type.Optional(
            Type.String({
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
      ExpirationDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the funds confirmation authorisation will expire.\nIf this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Status: Type.Union(
        [
          Type.Literal('Authorised'),
          Type.Literal('AwaitingAuthorisation'),
          Type.Literal('Rejected'),
          Type.Literal('Revoked'),
        ],
        { description: 'Specifies the status of consent resource in code form.' },
      ),
      StatusUpdateDateTime: Type.String({
        format: 'date-time',
        description:
          'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBFundsConfirmationConsentResponse1', additionalProperties: false },
)

export type OBFundsConfirmationConsentResponse1 = Static<
  typeof OBFundsConfirmationConsentResponse1Schema
>

export const OBFundsConfirmationResponse1Schema = Type.Object(
  {
    Data: Type.Object({
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      CreationDateTime: Type.String({
        format: 'date-time',
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
      FundsAvailable: Type.Boolean({
        description: 'Flag to indicate the result of a confirmation of funds check.',
      }),
      FundsConfirmationId: Type.String({
        minLength: 1,
        maxLength: 40,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      }),
      InstructedAmount: Type.Object(
        {
          Amount: Type.String({
            pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
            description:
              'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          }),
          Currency: Type.String({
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
      Reference: Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBFundsConfirmationResponse1', additionalProperties: false },
)

export type OBFundsConfirmationResponse1 = Static<typeof OBFundsConfirmationResponse1Schema>

export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
      scopes: { fundsconfirmations: 'Funds confirmation entitlement' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}
export const TPPOAuth2SecuritySecurityScheme = {
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      scopes: { fundsconfirmations: 'Funds confirmation entitlement' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}

export const _200FundsConfirmationConsentsConsentIdReadResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBFundsConfirmationConsentResponse1Schema)),
    },
  },
  description: 'Funds Confirmation Consent Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201FundsConfirmationConsentsCreatedResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBFundsConfirmationConsentResponse1Schema)),
    },
  },
  description: 'Funds Confirmation Consent Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201FundsConfirmationsCreatedResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBFundsConfirmationResponse1Schema)),
    },
  },
  description: 'Funds Confirmation Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _204FundsConfirmationConsentsConsentIdDeletedResponse = {
  description: 'Funds Confirmation Consent Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _400ErrorResponse = {
  content: {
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
  },
}
