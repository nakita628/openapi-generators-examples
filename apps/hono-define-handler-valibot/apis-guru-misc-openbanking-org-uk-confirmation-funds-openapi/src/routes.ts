import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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

export const OBFundsConfirmation1Schema = v.strictObject({
  Data: v.object({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      ),
    ),
    InstructedAmount: v.pipe(
      v.object({
        Amount: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)),
          v.description(
            'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          ),
        ),
        Currency: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
          ),
        ),
      }),
      v.description(
        'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
      ),
    ),
    Reference: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description(
        'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      ),
    ),
  }),
})

export type OBFundsConfirmation1 = v.InferOutput<typeof OBFundsConfirmation1Schema>

export const OBFundsConfirmationConsent1Schema = v.strictObject({
  Data: v.object({
    DebtorAccount: v.pipe(
      v.object({
        Identification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
            v.description(
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
            ),
          ),
        ),
        SchemeName: v.pipe(
          v.string(),
          v.description(
            'Name of the identification scheme, in a coded form as published in an external list.',
          ),
        ),
        SecondaryIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
            v.description(
              'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
            ),
          ),
        ),
      }),
      v.description(
        'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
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
          'Specified date and time the funds confirmation authorisation will expire.\n If this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
  }),
})

export type OBFundsConfirmationConsent1 = v.InferOutput<typeof OBFundsConfirmationConsent1Schema>

export const OBFundsConfirmationConsentResponse1Schema = v.strictObject({
  Data: v.object({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'Unique identification as assigned to identify the funds confirmation consent resource.',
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
    DebtorAccount: v.pipe(
      v.object({
        Identification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
            v.description(
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
            ),
          ),
        ),
        SchemeName: v.pipe(
          v.string(),
          v.description(
            'Name of the identification scheme, in a coded form as published in an external list.',
          ),
        ),
        SecondaryIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
            v.description(
              'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
            ),
          ),
        ),
      }),
      v.description(
        'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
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
          'Specified date and time the funds confirmation authorisation will expire.\nIf this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Status: v.pipe(
      v.picklist(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked']),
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
})

export type OBFundsConfirmationConsentResponse1 = v.InferOutput<
  typeof OBFundsConfirmationConsentResponse1Schema
>

export const OBFundsConfirmationResponse1Schema = v.strictObject({
  Data: v.object({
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
      v.description(
        'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    FundsAvailable: v.pipe(
      v.boolean(),
      v.description('Flag to indicate the result of a confirmation of funds check.'),
    ),
    FundsConfirmationId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      ),
    ),
    InstructedAmount: v.pipe(
      v.object({
        Amount: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)),
          v.description(
            'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          ),
        ),
        Currency: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
          ),
        ),
      }),
      v.description(
        'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
      ),
    ),
    Reference: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description(
        'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      ),
    ),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBFundsConfirmationResponse1 = v.InferOutput<typeof OBFundsConfirmationResponse1Schema>

export const AuthorizationParamsSchema = v.string()
export const ConsentIdParamsSchema = v.string()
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
      schema: v.string(),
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
      schema: v.string(),
    },
  },
}
export const _201FundsConfirmationsCreatedResponse = {
  content: { 'application/json; charset=utf-8': { schema: OBFundsConfirmationResponse1Schema } },
  description: 'Funds Confirmation Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
    },
  },
}
export const _204FundsConfirmationConsentsConsentIdDeletedResponse = {
  description: 'Funds Confirmation Consent Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
    },
  },
}
export const _400ErrorResponse = {
  content: { 'application/json; charset=utf-8': { schema: OBErrorResponse1Schema } },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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
  content: { 'application/json; charset=utf-8': { schema: OBErrorResponse1Schema } },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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
  content: { 'application/json; charset=utf-8': { schema: OBErrorResponse1Schema } },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: v.string(),
    },
  },
}

export const postFundsConfirmationConsentsHandler = defineHandler({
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
  json: OBFundsConfirmationConsent1Schema,
})

export const getFundsConfirmationConsentsConsentIdHandler = defineHandler({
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
})

export const deleteFundsConfirmationConsentsConsentIdHandler = defineHandler({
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
})

export const postFundsConfirmationsHandler = defineHandler({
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
  json: OBFundsConfirmation1Schema,
})
