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

export const ErrorAPIKeyNotFoundSchema = Type.Object(
  {
    detail: Type.String({
      description: 'More detail regarding this error, including the API key supplied',
      examples: ["API key 'abc123' not found"],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Description of the error', examples: ['Invalid API Key'] }),
    type: Type.String({
      description: 'URL for further information',
      examples: ['https://developer.nexmo.com/api-errors#invalid-api-key'],
    }),
  },
  { ref: 'ErrorAPIKeyNotFound', description: 'This API key was not recognised' },
)

export type ErrorAPIKeyNotFound = Static<typeof ErrorAPIKeyNotFoundSchema>

export const ErrorAuthenticationFailedSchema = Type.Object(
  {
    'error-code': Type.Optional(Type.Any({ examples: ['401'] })),
    'error-code-label': Type.Optional(Type.Any({ examples: ['authentication failed'] })),
  },
  { ref: 'ErrorAuthenticationFailed', description: 'Authentication Failed' },
)

export type ErrorAuthenticationFailed = Static<typeof ErrorAuthenticationFailedSchema>

export const ErrorAuthenticationFailedAccountBalanceSchema = Type.Object(
  {
    'error-code': Type.Optional(Type.Any({ examples: ['401'] })),
    'error-code-label': Type.Optional(Type.Any({ examples: ['authentication failed'] })),
  },
  { ref: 'ErrorAuthenticationFailedAccountBalance', description: 'Authentication Failed' },
)

export type ErrorAuthenticationFailedAccountBalance = Static<
  typeof ErrorAuthenticationFailedAccountBalanceSchema
>

export const ErrorAutoReloadNotEnabledSchema = Type.Object(
  {
    'error-code': Type.Optional(Type.Any({ examples: ['401'] })),
    'error-code-label': Type.Optional(Type.Any({ examples: ['not auto-reload enabled'] })),
  },
  { ref: 'ErrorAutoReloadNotEnabled', description: 'Auto-Reload not enabled' },
)

export type ErrorAutoReloadNotEnabled = Static<typeof ErrorAutoReloadNotEnabledSchema>

export const ErrorSecretIDNotFoundSchema = Type.Object(
  {
    detail: Type.String({
      description: 'More detail regarding this error, including the secret ID supplied',
      examples: ["ID '07239aeb-d756-4c32-a1de-cf64f8b21827' could not be found"],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Description of the error', examples: ['Invalid ID'] }),
    type: Type.String({
      description: 'URL for further information',
      examples: ['https://developer.nexmo.com/api-errors#invalid-id'],
    }),
  },
  { ref: 'ErrorSecretIDNotFound', description: 'This secret ID was not recognised' },
)

export type ErrorSecretIDNotFound = Static<typeof ErrorSecretIDNotFoundSchema>

export const AccountBalanceSchema = Type.Object(
  {
    autoReload: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Whether the account has auto-reloading enabled',
        examples: [false],
      }),
    ),
    value: Type.Optional(
      Type.Number({ description: 'The balance of the account, in EUR', examples: [10.28] }),
    ),
  },
  { ref: 'accountBalance' },
)

export type AccountBalance = Static<typeof AccountBalanceSchema>

export const AccountSettingsSchema = Type.Object(
  {
    'dr-callback-url': Type.Optional(
      Type.String({
        description: 'The current or updated delivery receipt webhook URI',
        examples: ['https://example.com/webhooks/delivery-receipt'],
      }),
    ),
    'max-calls-per-second': Type.Optional(
      Type.Integer({ description: 'The maximum number of API calls per second.', examples: [30] }),
    ),
    'max-inbound-request': Type.Optional(
      Type.Integer({
        description: 'The maximum number of inbound messages per second.',
        examples: [30],
      }),
    ),
    'max-outbound-request': Type.Optional(
      Type.Integer({
        description: 'The maximum number of outbound messages per second.',
        examples: [30],
      }),
    ),
    'mo-callback-url': Type.Optional(
      Type.String({
        description: 'The current or updated inbound message webhook URI',
        examples: ['https://example.com/webhooks/inbound-sms'],
      }),
    ),
  },
  { ref: 'accountSettings' },
)

export type AccountSettings = Static<typeof AccountSettingsSchema>

export const AccountSettingsRequestSchema = Type.Object(
  {
    drCallBackUrl: Type.Optional(
      Type.String({
        description:
          'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
        examples: ['https://example.com/webhooks/delivery-receipt'],
      }),
    ),
    moCallBackUrl: Type.Optional(
      Type.String({
        description:
          'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
        examples: ['https://example.com/webhooks/inbound-sms'],
      }),
    ),
  },
  { ref: 'accountSettingsRequest' },
)

export type AccountSettingsRequest = Static<typeof AccountSettingsRequestSchema>

export const CreateSecretRequestSchema = Type.Object(
  {
    secret: Type.String({
      description:
        'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
      examples: ['example-4PI-secret'],
    }),
  },
  { ref: 'createSecretRequest' },
)

export type CreateSecretRequest = Static<typeof CreateSecretRequestSchema>

export const RegisterEmailRequestSchema = Type.Object(
  {
    application_ids: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "An optional array of additional ApplicationID's that the value is to be assigned to.",
          examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'An optional name to be attached to this binding',
        examples: ['my-email-link'],
      }),
    ),
    provider: Type.Literal('email', {
      description: 'The delivery method by which the value would be assigned. Always `email`',
      examples: ['email'],
    }),
    value: Type.String({
      format: 'email',
      description: 'The email adress to attach to the application(s)',
      examples: ['bob@company.com'],
    }),
  },
  { ref: 'registerEmailRequest' },
)

export type RegisterEmailRequest = Static<typeof RegisterEmailRequestSchema>

export const RegisterEmailResponseSchema = Type.Object(
  {
    application_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of ApplicationID strings attached to the value provided.',
        examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'An optional name to be attached to this binding',
        examples: ['optionalName'],
      }),
    ),
    provider: Type.Optional(
      Type.Literal('email', {
        description: 'Enum identifer of provider type.',
        examples: ['email'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'Value given to the provider to attach to the Application IDs.',
        examples: ['alice@company.com'],
      }),
    ),
  },
  { ref: 'registerEmailResponse' },
)

export type RegisterEmailResponse = Static<typeof RegisterEmailResponseSchema>

export const SecretMgmtLinksSchema = Type.Object(
  {
    self: Type.Optional(
      Type.Object(
        { href: Type.Optional(Type.String({ description: 'The URI for this resource' })) },
        { description: 'This resource' },
      ),
    ),
  },
  { ref: 'secretMgmtLinks', description: 'Links related to this resource' },
)

export type SecretMgmtLinks = Static<typeof SecretMgmtLinksSchema>

export const SecretInfoSchema = Type.Object(
  {
    _links: Type.Optional(SecretMgmtLinksSchema),
    created_at: Type.Optional(
      Type.String({
        description: 'Creation date/time for this secret',
        examples: ['2017-03-02T16:34:49Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Secret ID', examples: ['ad6dc56f-07b5-46e1-a527-85530e625800'] }),
    ),
  },
  { ref: 'secretInfo' },
)

export type SecretInfo = Static<typeof SecretInfoSchema>

export const SuccessSchema = Type.Object(
  {
    'error-code': Type.Optional(Type.Any({ examples: ['200'] })),
    'error-code-label': Type.Optional(Type.Any({ examples: ['success'] })),
  },
  { ref: 'success' },
)

export type Success = Static<typeof SuccessSchema>

export const TopupRequestSchema = Type.Object(
  {
    trx: Type.String({
      description:
        'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
      examples: ['8ef2447e69604f642ae59363aa5f781b'],
    }),
  },
  { ref: 'topupRequest' },
)

export type TopupRequest = Static<typeof TopupRequestSchema>

export const APIKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiKeyForAuthParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['abcd1234'] })),
)
export const ApiSecretForAuthParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['ABCDEFGH01234abc'] })),
)
export const SecretIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BasicAuthSecurityScheme = {
  description:
    'Provide an `Authorization` header, with a value of "Basic" followed by the result of base64-encoding your Vonage API key and secret separated by a colon. You can find your API key and secret on the [dashboard](https://dashboard.nexmo.com) and more information is available [on the developer portal](https://developer.nexmo.com/concepts/guides/authentication#header-based-api-key-and-secret-authentication).\nIf your API key were aaa012 and your API secret were abc123456789 then your HTTP header would be: `Authorization: Basic YWFhMDEyOmFiYzEyMzQ1Njc4OQ==`',
  scheme: 'basic',
  type: 'http',
}

export const BadCredentialsErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.Optional(
              Type.String({
                description: 'More detail regarding this error, including the expected value',
                examples: ['You did not provide correct credentials.'],
              }),
            ),
            instance: Type.Optional(
              Type.String({
                description: 'Internal Trace ID',
                examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
              }),
            ),
            title: Type.Optional(
              Type.String({ description: 'Description of the error', examples: ['Unauthorized'] }),
            ),
            type: Type.Optional(
              Type.String({
                description: 'URL for further information',
                examples: ['https://developer.nexmo.com/api-errors#unauthorized'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Credentials are missing or invalid',
}
