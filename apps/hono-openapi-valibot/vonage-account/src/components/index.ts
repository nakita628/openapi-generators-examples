import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorAPIKeyNotFoundSchema = v.pipe(
  v.pipe(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('More detail regarding this error, including the API key supplied'),
        v.metadata({ examples: ["API key 'abc123' not found"] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Description of the error'),
        v.metadata({ examples: ['Invalid API Key'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('URL for further information'),
        v.metadata({ examples: ['https://developer.nexmo.com/api-errors#invalid-api-key'] }),
      ),
    }),
    v.description('This API key was not recognised'),
  ),
  v.metadata({ ref: 'ErrorAPIKeyNotFound' }),
)

export type ErrorAPIKeyNotFound = v.InferOutput<typeof ErrorAPIKeyNotFoundSchema>

export const ErrorAuthenticationFailedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'error-code': v.pipe(v.any(), v.metadata({ examples: ['401'] })),
        'error-code-label': v.pipe(v.any(), v.metadata({ examples: ['authentication failed'] })),
      }),
    ),
    v.description('Authentication Failed'),
  ),
  v.metadata({ ref: 'ErrorAuthenticationFailed' }),
)

export type ErrorAuthenticationFailed = v.InferOutput<typeof ErrorAuthenticationFailedSchema>

export const ErrorAuthenticationFailedAccountBalanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'error-code': v.pipe(v.any(), v.metadata({ examples: ['401'] })),
        'error-code-label': v.pipe(v.any(), v.metadata({ examples: ['authentication failed'] })),
      }),
    ),
    v.description('Authentication Failed'),
  ),
  v.metadata({ ref: 'ErrorAuthenticationFailedAccountBalance' }),
)

export type ErrorAuthenticationFailedAccountBalance = v.InferOutput<
  typeof ErrorAuthenticationFailedAccountBalanceSchema
>

export const ErrorAutoReloadNotEnabledSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'error-code': v.pipe(v.any(), v.metadata({ examples: ['401'] })),
        'error-code-label': v.pipe(v.any(), v.metadata({ examples: ['not auto-reload enabled'] })),
      }),
    ),
    v.description('Auto-Reload not enabled'),
  ),
  v.metadata({ ref: 'ErrorAutoReloadNotEnabled' }),
)

export type ErrorAutoReloadNotEnabled = v.InferOutput<typeof ErrorAutoReloadNotEnabledSchema>

export const ErrorSecretIDNotFoundSchema = v.pipe(
  v.pipe(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('More detail regarding this error, including the secret ID supplied'),
        v.metadata({ examples: ["ID '07239aeb-d756-4c32-a1de-cf64f8b21827' could not be found"] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Description of the error'),
        v.metadata({ examples: ['Invalid ID'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('URL for further information'),
        v.metadata({ examples: ['https://developer.nexmo.com/api-errors#invalid-id'] }),
      ),
    }),
    v.description('This secret ID was not recognised'),
  ),
  v.metadata({ ref: 'ErrorSecretIDNotFound' }),
)

export type ErrorSecretIDNotFound = v.InferOutput<typeof ErrorSecretIDNotFoundSchema>

export const AccountBalanceSchema = v.pipe(
  v.partial(
    v.object({
      autoReload: v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description('Whether the account has auto-reloading enabled'),
        v.metadata({ examples: [false] }),
      ),
      value: v.pipe(
        v.number(),
        v.description('The balance of the account, in EUR'),
        v.metadata({ examples: [10.28] }),
      ),
    }),
  ),
  v.metadata({ ref: 'accountBalance' }),
)

export type AccountBalance = v.InferOutput<typeof AccountBalanceSchema>

export const AccountSettingsSchema = v.pipe(
  v.partial(
    v.object({
      'dr-callback-url': v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The current or updated delivery receipt webhook URI'),
        v.metadata({ examples: ['https://example.com/webhooks/delivery-receipt'] }),
      ),
      'max-calls-per-second': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of API calls per second.'),
        v.metadata({ examples: [30] }),
      ),
      'max-inbound-request': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of inbound messages per second.'),
        v.metadata({ examples: [30] }),
      ),
      'max-outbound-request': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of outbound messages per second.'),
        v.metadata({ examples: [30] }),
      ),
      'mo-callback-url': v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The current or updated inbound message webhook URI'),
        v.metadata({ examples: ['https://example.com/webhooks/inbound-sms'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'accountSettings' }),
)

export type AccountSettings = v.InferOutput<typeof AccountSettingsSchema>

export const AccountSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      drCallBackUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
        ),
        v.metadata({ examples: ['https://example.com/webhooks/delivery-receipt'] }),
      ),
      moCallBackUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
        ),
        v.metadata({ examples: ['https://example.com/webhooks/inbound-sms'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'accountSettingsRequest' }),
)

export type AccountSettingsRequest = v.InferOutput<typeof AccountSettingsRequestSchema>

export const CreateSecretRequestSchema = v.pipe(
  v.object({
    secret: v.pipe(
      v.string(),
      v.description(
        'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
      ),
      v.metadata({ examples: ['example-4PI-secret'] }),
    ),
  }),
  v.metadata({ ref: 'createSecretRequest' }),
)

export type CreateSecretRequest = v.InferOutput<typeof CreateSecretRequestSchema>

export const RegisterEmailRequestSchema = v.pipe(
  v.object({
    application_ids: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "An optional array of additional ApplicationID's that the value is to be assigned to.",
        ),
        v.metadata({
          examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
        }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional name to be attached to this binding'),
        v.metadata({ examples: ['my-email-link'] }),
      ),
    ),
    provider: v.pipe(
      v.literal('email'),
      v.description('The delivery method by which the value would be assigned. Always `email`'),
      v.metadata({ examples: ['email'] }),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email adress to attach to the application(s)'),
      v.metadata({ examples: ['bob@company.com'] }),
    ),
  }),
  v.metadata({ ref: 'registerEmailRequest' }),
)

export type RegisterEmailRequest = v.InferOutput<typeof RegisterEmailRequestSchema>

export const RegisterEmailResponseSchema = v.pipe(
  v.partial(
    v.object({
      application_ids: v.pipe(
        v.array(v.string()),
        v.description('An array of ApplicationID strings attached to the value provided.'),
        v.metadata({
          examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
        }),
      ),
      name: v.pipe(
        v.string(),
        v.description('An optional name to be attached to this binding'),
        v.metadata({ examples: ['optionalName'] }),
      ),
      provider: v.pipe(
        v.literal('email'),
        v.description('Enum identifer of provider type.'),
        v.metadata({ examples: ['email'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('Value given to the provider to attach to the Application IDs.'),
        v.metadata({ examples: ['alice@company.com'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'registerEmailResponse' }),
)

export type RegisterEmailResponse = v.InferOutput<typeof RegisterEmailResponseSchema>

export const SecretMgmtLinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        self: v.pipe(
          v.partial(
            v.object({ href: v.pipe(v.string(), v.description('The URI for this resource')) }),
          ),
          v.description('This resource'),
        ),
      }),
    ),
    v.description('Links related to this resource'),
  ),
  v.metadata({ ref: 'secretMgmtLinks' }),
)

export type SecretMgmtLinks = v.InferOutput<typeof SecretMgmtLinksSchema>

export const SecretInfoSchema = v.pipe(
  v.partial(
    v.object({
      _links: SecretMgmtLinksSchema,
      created_at: v.pipe(
        v.string(),
        v.description('Creation date/time for this secret'),
        v.metadata({ examples: ['2017-03-02T16:34:49Z'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Secret ID'),
        v.metadata({ examples: ['ad6dc56f-07b5-46e1-a527-85530e625800'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'secretInfo' }),
)

export type SecretInfo = v.InferOutput<typeof SecretInfoSchema>

export const SuccessSchema = v.pipe(
  v.partial(
    v.object({
      'error-code': v.pipe(v.any(), v.metadata({ examples: ['200'] })),
      'error-code-label': v.pipe(v.any(), v.metadata({ examples: ['success'] })),
    }),
  ),
  v.metadata({ ref: 'success' }),
)

export type Success = v.InferOutput<typeof SuccessSchema>

export const TopupRequestSchema = v.pipe(
  v.object({
    trx: v.pipe(
      v.string(),
      v.description(
        'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
      ),
      v.metadata({ examples: ['8ef2447e69604f642ae59363aa5f781b'] }),
    ),
  }),
  v.metadata({ ref: 'topupRequest' }),
)

export type TopupRequest = v.InferOutput<typeof TopupRequestSchema>

export const APIKeyParamsSchema = resolver(v.string())
export const ApiKeyForAuthParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
)
export const ApiSecretForAuthParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
)
export const SecretIdParamsSchema = resolver(v.string())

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
        v.partial(
          v.object({
            detail: v.pipe(
              v.string(),
              v.description('More detail regarding this error, including the expected value'),
              v.metadata({ examples: ['You did not provide correct credentials.'] }),
            ),
            instance: v.pipe(
              v.string(),
              v.description('Internal Trace ID'),
              v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
            ),
            title: v.pipe(
              v.string(),
              v.description('Description of the error'),
              v.metadata({ examples: ['Unauthorized'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('URL for further information'),
              v.metadata({ examples: ['https://developer.nexmo.com/api-errors#unauthorized'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Credentials are missing or invalid',
}
