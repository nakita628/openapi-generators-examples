import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorAPIKeyNotFoundSchema = type({
  detail: type('string').describe(
    'More detail regarding this error, including the API key supplied',
  ),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Description of the error'),
  type: type('string').describe('URL for further information'),
}).describe('This API key was not recognised')

export type ErrorAPIKeyNotFound = typeof ErrorAPIKeyNotFoundSchema.infer

export const ErrorAuthenticationFailedSchema = type({
  'error-code?': 'unknown',
  'error-code-label?': 'unknown',
}).describe('Authentication Failed')

export type ErrorAuthenticationFailed = typeof ErrorAuthenticationFailedSchema.infer

export const ErrorAuthenticationFailedAccountBalanceSchema = type({
  'error-code?': 'unknown',
  'error-code-label?': 'unknown',
}).describe('Authentication Failed')

export type ErrorAuthenticationFailedAccountBalance =
  typeof ErrorAuthenticationFailedAccountBalanceSchema.infer

export const ErrorAutoReloadNotEnabledSchema = type({
  'error-code?': 'unknown',
  'error-code-label?': 'unknown',
}).describe('Auto-Reload not enabled')

export type ErrorAutoReloadNotEnabled = typeof ErrorAutoReloadNotEnabledSchema.infer

export const ErrorSecretIDNotFoundSchema = type({
  detail: type('string').describe(
    'More detail regarding this error, including the secret ID supplied',
  ),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Description of the error'),
  type: type('string').describe('URL for further information'),
}).describe('This secret ID was not recognised')

export type ErrorSecretIDNotFound = typeof ErrorSecretIDNotFoundSchema.infer

export const AccountBalanceSchema = type({
  'autoReload?': type('true | false').describe('Whether the account has auto-reloading enabled'),
  'value?': type('number').describe('The balance of the account, in EUR'),
})

export type AccountBalance = typeof AccountBalanceSchema.infer

export const AccountSettingsSchema = type({
  'dr-callback-url?': type('string.url').describe(
    'The current or updated delivery receipt webhook URI',
  ),
  'max-calls-per-second?': type('number.integer').describe(
    'The maximum number of API calls per second.',
  ),
  'max-inbound-request?': type('number.integer').describe(
    'The maximum number of inbound messages per second.',
  ),
  'max-outbound-request?': type('number.integer').describe(
    'The maximum number of outbound messages per second.',
  ),
  'mo-callback-url?': type('string.url').describe(
    'The current or updated inbound message webhook URI',
  ),
})

export type AccountSettings = typeof AccountSettingsSchema.infer

export const AccountSettingsRequestSchema = type({
  'drCallBackUrl?': type('string.url').describe(
    'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
  ),
  'moCallBackUrl?': type('string.url').describe(
    'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
  ),
})

export type AccountSettingsRequest = typeof AccountSettingsRequestSchema.infer

export const CreateSecretRequestSchema = type({
  secret: type('string').describe(
    'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
  ),
})

export type CreateSecretRequest = typeof CreateSecretRequestSchema.infer

export const RegisterEmailRequestSchema = type({
  'application_ids?': type({}).describe(
    "An optional array of additional ApplicationID's that the value is to be assigned to.",
  ),
  'name?': type('string').describe('An optional name to be attached to this binding'),
  provider: type("'email'").describe(
    'The delivery method by which the value would be assigned. Always `email`',
  ),
  value: type('string.email').describe('The email adress to attach to the application(s)'),
})

export type RegisterEmailRequest = typeof RegisterEmailRequestSchema.infer

export const RegisterEmailResponseSchema = type({
  'application_ids?': type('string[]').describe(
    'An array of ApplicationID strings attached to the value provided.',
  ),
  'name?': type('string').describe('An optional name to be attached to this binding'),
  'provider?': type("'email'").describe('Enum identifer of provider type.'),
  'value?': type('string').describe(
    'Value given to the provider to attach to the Application IDs.',
  ),
})

export type RegisterEmailResponse = typeof RegisterEmailResponseSchema.infer

export const SecretMgmtLinksSchema = type({
  'self?': type({ 'href?': type('string').describe('The URI for this resource') }).describe(
    'This resource',
  ),
}).describe('Links related to this resource')

export type SecretMgmtLinks = typeof SecretMgmtLinksSchema.infer

export const SecretInfoSchema = type({
  '_links?': SecretMgmtLinksSchema,
  'created_at?': type('string').describe('Creation date/time for this secret'),
  'id?': type('string').describe('Secret ID'),
})

export type SecretInfo = typeof SecretInfoSchema.infer

export const SuccessSchema = type({ 'error-code?': 'unknown', 'error-code-label?': 'unknown' })

export type Success = typeof SuccessSchema.infer

export const TopupRequestSchema = type({
  trx: type('string').describe(
    'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
  ),
})

export type TopupRequest = typeof TopupRequestSchema.infer

export const APIKeyParamsSchema = type('string')
export const ApiKeyForAuthParamsSchema = type('string')
export const ApiSecretForAuthParamsSchema = type('string')
export const SecretIdParamsSchema = type('string')

export const BasicAuthSecurityScheme = {
  description:
    'Provide an `Authorization` header, with a value of "Basic" followed by the result of base64-encoding your Vonage API key and secret separated by a colon. You can find your API key and secret on the [dashboard](https://dashboard.nexmo.com) and more information is available [on the developer portal](https://developer.nexmo.com/concepts/guides/authentication#header-based-api-key-and-secret-authentication).\nIf your API key were aaa012 and your API secret were abc123456789 then your HTTP header would be: `Authorization: Basic YWFhMDEyOmFiYzEyMzQ1Njc4OQ==`',
  scheme: 'basic',
  type: 'http',
}

export const BadCredentialsErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'detail?': type('string').describe(
          'More detail regarding this error, including the expected value',
        ),
        'instance?': type('string').describe('Internal Trace ID'),
        'title?': type('string').describe('Description of the error'),
        'type?': type('string').describe('URL for further information'),
      }),
    },
  },
  description: 'Credentials are missing or invalid',
}

export const getAccountGetBalanceHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string', api_secret: 'string' })['~standard'] },
  response: { '~standard': AccountBalanceSchema['~standard'] },
})

export const postAccountRegisterSenderHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string', api_secret: 'string' })['~standard'] },
  json: { '~standard': RegisterEmailRequestSchema['~standard'] },
  response: { '~standard': RegisterEmailResponseSchema['~standard'] },
})

export const postAccountSettingsHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string', api_secret: 'string' })['~standard'] },
  form: { '~standard': AccountSettingsRequestSchema['~standard'] },
  response: { '~standard': AccountSettingsSchema['~standard'] },
})

export const postAccountTopUpHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string', api_secret: 'string' })['~standard'] },
  form: { '~standard': TopupRequestSchema['~standard'] },
  response: { '~standard': SuccessSchema['~standard'] },
})

export const getAccountsApiKeySecretsHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_embedded?': type({
        'secrets?': type(SecretInfoSchema).array().describe('Array of API secrets'),
      }).describe('The single `secrets` key returns an array of API secrets'),
      '_links?': SecretMgmtLinksSchema,
    })['~standard'],
  },
})

export const postAccountsApiKeySecretsHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  json: { '~standard': CreateSecretRequestSchema['~standard'] },
  response: { '~standard': SecretInfoSchema['~standard'] },
})

export const getAccountsApiKeySecretsSecretIdHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string', secret_id: 'string' })['~standard'] },
  response: { '~standard': SecretInfoSchema['~standard'] },
})

export const deleteAccountsApiKeySecretsSecretIdHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string', secret_id: 'string' })['~standard'] },
})
