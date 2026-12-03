import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ISODateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Schema.Schema.Type<typeof ISODateTimeSchema>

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

export const OBFundsConfirmation1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      ConsentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      InstructedAmount: Schema.Struct({
        Amount: Schema.String.check(Schema.isPattern(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)).annotate({
          description:
            'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
        }),
        Currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
          description:
            'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
        }),
      }).annotate({
        description:
          'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
      }),
      Reference: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data'].includes(key))))

export type OBFundsConfirmation1 = Schema.Schema.Type<typeof OBFundsConfirmation1Schema>

export const OBFundsConfirmationConsent1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      DebtorAccount: Schema.Struct({
        Identification: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({
          description:
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
        }),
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
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
          }),
        ),
        SchemeName: Schema.String.annotate({
          description:
            'Name of the identification scheme, in a coded form as published in an external list.',
        }),
        SecondaryIdentification: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 34, {
              expected: 'a string of at most 34 characters',
            }),
          ).annotate({
            description:
              'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
          }),
        ),
      }).annotate({
        description:
          'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
      }),
      ExpirationDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified date and time the funds confirmation authorisation will expire.\n If this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data'].includes(key))))

export type OBFundsConfirmationConsent1 = Schema.Schema.Type<
  typeof OBFundsConfirmationConsent1Schema
>

export const OBFundsConfirmationConsentResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      ConsentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'Unique identification as assigned to identify the funds confirmation consent resource.',
      }),
      CreationDateTime: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
      DebtorAccount: Schema.Struct({
        Identification: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({
          description:
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
        }),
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
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
          }),
        ),
        SchemeName: Schema.String.annotate({
          description:
            'Name of the identification scheme, in a coded form as published in an external list.',
        }),
        SecondaryIdentification: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 34, {
              expected: 'a string of at most 34 characters',
            }),
          ).annotate({
            description:
              'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
          }),
        ),
      }).annotate({
        description:
          'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
      }),
      ExpirationDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified date and time the funds confirmation authorisation will expire.\nIf this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Status: Schema.Literals([
        'Authorised',
        'AwaitingAuthorisation',
        'Rejected',
        'Revoked',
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
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBFundsConfirmationConsentResponse1 = Schema.Schema.Type<
  typeof OBFundsConfirmationConsentResponse1Schema
>

export const OBFundsConfirmationResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      ConsentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      CreationDateTime: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
      FundsAvailable: Schema.Boolean.annotate({
        description: 'Flag to indicate the result of a confirmation of funds check.',
      }),
      FundsConfirmationId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      }),
      InstructedAmount: Schema.Struct({
        Amount: Schema.String.check(Schema.isPattern(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)).annotate({
          description:
            'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
        }),
        Currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
          description:
            'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
        }),
      }).annotate({
        description:
          'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
      }),
      Reference: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
    }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBFundsConfirmationResponse1 = Schema.Schema.Type<
  typeof OBFundsConfirmationResponse1Schema
>

export const AuthorizationParamsSchema = Schema.String
export const ConsentIdParamsSchema = Schema.String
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
    'application/json; charset=utf-8': { schema: OBFundsConfirmationConsentResponse1Schema },
  },
  description: 'Funds Confirmation Consent Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _201FundsConfirmationConsentsCreatedResponse = {
  content: {
    'application/json; charset=utf-8': { schema: OBFundsConfirmationConsentResponse1Schema },
  },
  description: 'Funds Confirmation Consent Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _201FundsConfirmationsCreatedResponse = {
  content: { 'application/json; charset=utf-8': { schema: OBFundsConfirmationResponse1Schema } },
  description: 'Funds Confirmation Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _204FundsConfirmationConsentsConsentIdDeletedResponse = {
  description: 'Funds Confirmation Consent Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _400ErrorResponse = {
  content: { 'application/json; charset=utf-8': { schema: OBErrorResponse1Schema } },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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
  content: { 'application/json; charset=utf-8': { schema: OBErrorResponse1Schema } },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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
  content: { 'application/json; charset=utf-8': { schema: OBErrorResponse1Schema } },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}

export const postFundsConfirmationConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBFundsConfirmationConsent1Schema),
})

export const getFundsConfirmationConsentsConsentIdHandler = defineHandler({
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
})

export const deleteFundsConfirmationConsentsConsentIdHandler = defineHandler({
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
})

export const postFundsConfirmationsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBFundsConfirmation1Schema),
})
