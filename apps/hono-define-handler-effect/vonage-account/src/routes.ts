import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorAPIKeyNotFoundSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'More detail regarding this error, including the API key supplied',
    jsonSchemaExamples: ["API key 'abc123' not found"],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Description of the error',
    jsonSchemaExamples: ['Invalid API Key'],
  }),
  type: Schema.String.annotate({
    description: 'URL for further information',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#invalid-api-key'],
  }),
}).annotate({ description: 'This API key was not recognised' })

export type ErrorAPIKeyNotFound = Schema.Schema.Type<typeof ErrorAPIKeyNotFoundSchema>

export const ErrorAuthenticationFailedSchema = Schema.Struct({
  'error-code': Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['401'] })),
  'error-code-label': Schema.optionalKey(
    Schema.Unknown.annotate({ jsonSchemaExamples: ['authentication failed'] }),
  ),
}).annotate({ description: 'Authentication Failed' })

export type ErrorAuthenticationFailed = Schema.Schema.Type<typeof ErrorAuthenticationFailedSchema>

export const ErrorAuthenticationFailedAccountBalanceSchema = Schema.Struct({
  'error-code': Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['401'] })),
  'error-code-label': Schema.optionalKey(
    Schema.Unknown.annotate({ jsonSchemaExamples: ['authentication failed'] }),
  ),
}).annotate({ description: 'Authentication Failed' })

export type ErrorAuthenticationFailedAccountBalance = Schema.Schema.Type<
  typeof ErrorAuthenticationFailedAccountBalanceSchema
>

export const ErrorAutoReloadNotEnabledSchema = Schema.Struct({
  'error-code': Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['401'] })),
  'error-code-label': Schema.optionalKey(
    Schema.Unknown.annotate({ jsonSchemaExamples: ['not auto-reload enabled'] }),
  ),
}).annotate({ description: 'Auto-Reload not enabled' })

export type ErrorAutoReloadNotEnabled = Schema.Schema.Type<typeof ErrorAutoReloadNotEnabledSchema>

export const ErrorSecretIDNotFoundSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'More detail regarding this error, including the secret ID supplied',
    jsonSchemaExamples: ["ID '07239aeb-d756-4c32-a1de-cf64f8b21827' could not be found"],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Description of the error',
    jsonSchemaExamples: ['Invalid ID'],
  }),
  type: Schema.String.annotate({
    description: 'URL for further information',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#invalid-id'],
  }),
}).annotate({ description: 'This secret ID was not recognised' })

export type ErrorSecretIDNotFound = Schema.Schema.Type<typeof ErrorSecretIDNotFoundSchema>

export const AccountBalanceSchema = Schema.Struct({
  autoReload: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'Whether the account has auto-reloading enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The balance of the account, in EUR',
      jsonSchemaExamples: [10.28],
    }),
  ),
})

export type AccountBalance = Schema.Schema.Type<typeof AccountBalanceSchema>

export const AccountSettingsSchema = Schema.Struct({
  'dr-callback-url': Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The current or updated delivery receipt webhook URI',
      jsonSchemaExamples: ['https://example.com/webhooks/delivery-receipt'],
    }),
  ),
  'max-calls-per-second': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of API calls per second.',
      jsonSchemaExamples: [30],
    }),
  ),
  'max-inbound-request': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of inbound messages per second.',
      jsonSchemaExamples: [30],
    }),
  ),
  'max-outbound-request': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of outbound messages per second.',
      jsonSchemaExamples: [30],
    }),
  ),
  'mo-callback-url': Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The current or updated inbound message webhook URI',
      jsonSchemaExamples: ['https://example.com/webhooks/inbound-sms'],
    }),
  ),
})

export type AccountSettings = Schema.Schema.Type<typeof AccountSettingsSchema>

export const AccountSettingsRequestSchema = Schema.Struct({
  drCallBackUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
      jsonSchemaExamples: ['https://example.com/webhooks/delivery-receipt'],
    }),
  ),
  moCallBackUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
      jsonSchemaExamples: ['https://example.com/webhooks/inbound-sms'],
    }),
  ),
})

export type AccountSettingsRequest = Schema.Schema.Type<typeof AccountSettingsRequestSchema>

export const CreateSecretRequestSchema = Schema.Struct({
  secret: Schema.String.annotate({
    description:
      'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
    jsonSchemaExamples: ['example-4PI-secret'],
  }),
})

export type CreateSecretRequest = Schema.Schema.Type<typeof CreateSecretRequestSchema>

export const RegisterEmailRequestSchema = Schema.Struct({
  application_ids: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "An optional array of additional ApplicationID's that the value is to be assigned to.",
      jsonSchemaExamples: [
        ['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3'],
      ],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional name to be attached to this binding',
      jsonSchemaExamples: ['my-email-link'],
    }),
  ),
  provider: Schema.Literal('email').annotate({
    description: 'The delivery method by which the value would be assigned. Always `email`',
    jsonSchemaExamples: ['email'],
  }),
  value: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'The email adress to attach to the application(s)',
    jsonSchemaExamples: ['bob@company.com'],
  }),
})

export type RegisterEmailRequest = Schema.Schema.Type<typeof RegisterEmailRequestSchema>

export const RegisterEmailResponseSchema = Schema.Struct({
  application_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of ApplicationID strings attached to the value provided.',
      jsonSchemaExamples: [
        ['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3'],
      ],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional name to be attached to this binding',
      jsonSchemaExamples: ['optionalName'],
    }),
  ),
  provider: Schema.optionalKey(
    Schema.Literal('email').annotate({
      description: 'Enum identifer of provider type.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value given to the provider to attach to the Application IDs.',
      jsonSchemaExamples: ['alice@company.com'],
    }),
  ),
})

export type RegisterEmailResponse = Schema.Schema.Type<typeof RegisterEmailResponseSchema>

export const SecretMgmtLinksSchema = Schema.Struct({
  self: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URI for this resource' }),
      ),
    }).annotate({ description: 'This resource' }),
  ),
}).annotate({ description: 'Links related to this resource' })

export type SecretMgmtLinks = Schema.Schema.Type<typeof SecretMgmtLinksSchema>

export const SecretInfoSchema = Schema.Struct({
  _links: Schema.optionalKey(SecretMgmtLinksSchema),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Creation date/time for this secret',
      jsonSchemaExamples: ['2017-03-02T16:34:49Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secret ID',
      jsonSchemaExamples: ['ad6dc56f-07b5-46e1-a527-85530e625800'],
    }),
  ),
})

export type SecretInfo = Schema.Schema.Type<typeof SecretInfoSchema>

export const SuccessSchema = Schema.Struct({
  'error-code': Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['200'] })),
  'error-code-label': Schema.optionalKey(
    Schema.Unknown.annotate({ jsonSchemaExamples: ['success'] }),
  ),
})

export type Success = Schema.Schema.Type<typeof SuccessSchema>

export const TopupRequestSchema = Schema.Struct({
  trx: Schema.String.annotate({
    description:
      'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
    jsonSchemaExamples: ['8ef2447e69604f642ae59363aa5f781b'],
  }),
})

export type TopupRequest = Schema.Schema.Type<typeof TopupRequestSchema>

export const APIKeyParamsSchema = Schema.String
export const ApiKeyForAuthParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['abcd1234'],
})
export const ApiSecretForAuthParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ABCDEFGH01234abc'],
})
export const SecretIdParamsSchema = Schema.String

export const BasicAuthSecurityScheme = {
  description:
    'Provide an `Authorization` header, with a value of "Basic" followed by the result of base64-encoding your Vonage API key and secret separated by a colon. You can find your API key and secret on the [dashboard](https://dashboard.nexmo.com) and more information is available [on the developer portal](https://developer.nexmo.com/concepts/guides/authentication#header-based-api-key-and-secret-authentication).\nIf your API key were aaa012 and your API secret were abc123456789 then your HTTP header would be: `Authorization: Basic YWFhMDEyOmFiYzEyMzQ1Njc4OQ==`',
  scheme: 'basic',
  type: 'http',
}

export const BadCredentialsErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description: 'More detail regarding this error, including the expected value',
            jsonSchemaExamples: ['You did not provide correct credentials.'],
          }),
        ),
        instance: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Internal Trace ID',
            jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Description of the error',
            jsonSchemaExamples: ['Unauthorized'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'URL for further information',
            jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#unauthorized'],
          }),
        ),
      }),
    },
  },
  description: 'Credentials are missing or invalid',
}

export const getAccountGetBalanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
      api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountBalanceSchema),
})

export const postAccountRegisterSenderHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
      api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegisterEmailRequestSchema),
  response: Schema.toStandardSchemaV1(RegisterEmailResponseSchema),
})

export const postAccountSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
      api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(AccountSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(AccountSettingsSchema),
})

export const postAccountTopUpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
      api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(TopupRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessSchema),
})

export const getAccountsApiKeySecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(
        Schema.Struct({
          secrets: Schema.optionalKey(
            Schema.Array(SecretInfoSchema).annotate({ description: 'Array of API secrets' }),
          ),
        }).annotate({ description: 'The single `secrets` key returns an array of API secrets' }),
      ),
      _links: Schema.optionalKey(SecretMgmtLinksSchema),
    }),
  ),
})

export const postAccountsApiKeySecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateSecretRequestSchema),
  response: Schema.toStandardSchemaV1(SecretInfoSchema),
})

export const getAccountsApiKeySecretsSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SecretInfoSchema),
})

export const deleteAccountsApiKeySecretsSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
  ),
})
