import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ErrorAPIKeyNotFoundSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'More detail regarding this error, including the API key supplied',
        examples: ["API key 'abc123' not found"],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({ description: 'Description of the error', examples: ['Invalid API Key'] }),
    type: z
      .string()
      .meta({
        description: 'URL for further information',
        examples: ['https://developer.nexmo.com/api-errors#invalid-api-key'],
      }),
  })
  .meta({ description: 'This API key was not recognised' })
  .meta({ ref: 'ErrorAPIKeyNotFound' })

export type ErrorAPIKeyNotFound = z.infer<typeof ErrorAPIKeyNotFoundSchema>

export const ErrorAuthenticationFailedSchema = z
  .object({
    'error-code': z
      .any()
      .meta({ examples: ['401'] })
      .exactOptional(),
    'error-code-label': z
      .any()
      .meta({ examples: ['authentication failed'] })
      .exactOptional(),
  })
  .meta({ description: 'Authentication Failed' })
  .meta({ ref: 'ErrorAuthenticationFailed' })

export type ErrorAuthenticationFailed = z.infer<typeof ErrorAuthenticationFailedSchema>

export const ErrorAuthenticationFailedAccountBalanceSchema = z
  .object({
    'error-code': z
      .any()
      .meta({ examples: ['401'] })
      .exactOptional(),
    'error-code-label': z
      .any()
      .meta({ examples: ['authentication failed'] })
      .exactOptional(),
  })
  .meta({ description: 'Authentication Failed' })
  .meta({ ref: 'ErrorAuthenticationFailedAccountBalance' })

export type ErrorAuthenticationFailedAccountBalance = z.infer<
  typeof ErrorAuthenticationFailedAccountBalanceSchema
>

export const ErrorAutoReloadNotEnabledSchema = z
  .object({
    'error-code': z
      .any()
      .meta({ examples: ['401'] })
      .exactOptional(),
    'error-code-label': z
      .any()
      .meta({ examples: ['not auto-reload enabled'] })
      .exactOptional(),
  })
  .meta({ description: 'Auto-Reload not enabled' })
  .meta({ ref: 'ErrorAutoReloadNotEnabled' })

export type ErrorAutoReloadNotEnabled = z.infer<typeof ErrorAutoReloadNotEnabledSchema>

export const ErrorSecretIDNotFoundSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'More detail regarding this error, including the secret ID supplied',
        examples: ["ID '07239aeb-d756-4c32-a1de-cf64f8b21827' could not be found"],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z.string().meta({ description: 'Description of the error', examples: ['Invalid ID'] }),
    type: z
      .string()
      .meta({
        description: 'URL for further information',
        examples: ['https://developer.nexmo.com/api-errors#invalid-id'],
      }),
  })
  .meta({ description: 'This secret ID was not recognised' })
  .meta({ ref: 'ErrorSecretIDNotFound' })

export type ErrorSecretIDNotFound = z.infer<typeof ErrorSecretIDNotFoundSchema>

export const AccountBalanceSchema = z
  .object({
    autoReload: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Whether the account has auto-reloading enabled', examples: [false] })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'The balance of the account, in EUR', examples: [10.28] })
      .exactOptional(),
  })
  .meta({ ref: 'accountBalance' })

export type AccountBalance = z.infer<typeof AccountBalanceSchema>

export const AccountSettingsSchema = z
  .object({
    'dr-callback-url': z
      .url()
      .meta({
        description: 'The current or updated delivery receipt webhook URI',
        examples: ['https://example.com/webhooks/delivery-receipt'],
      })
      .exactOptional(),
    'max-calls-per-second': z
      .int()
      .meta({ description: 'The maximum number of API calls per second.', examples: [30] })
      .exactOptional(),
    'max-inbound-request': z
      .int()
      .meta({ description: 'The maximum number of inbound messages per second.', examples: [30] })
      .exactOptional(),
    'max-outbound-request': z
      .int()
      .meta({ description: 'The maximum number of outbound messages per second.', examples: [30] })
      .exactOptional(),
    'mo-callback-url': z
      .url()
      .meta({
        description: 'The current or updated inbound message webhook URI',
        examples: ['https://example.com/webhooks/inbound-sms'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'accountSettings' })

export type AccountSettings = z.infer<typeof AccountSettingsSchema>

export const AccountSettingsRequestSchema = z
  .object({
    drCallBackUrl: z
      .url()
      .meta({
        description:
          'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
        examples: ['https://example.com/webhooks/delivery-receipt'],
      })
      .exactOptional(),
    moCallBackUrl: z
      .url()
      .meta({
        description:
          'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
        examples: ['https://example.com/webhooks/inbound-sms'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'accountSettingsRequest' })

export type AccountSettingsRequest = z.infer<typeof AccountSettingsRequestSchema>

export const CreateSecretRequestSchema = z
  .object({
    secret: z
      .string()
      .meta({
        description:
          'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
        examples: ['example-4PI-secret'],
      }),
  })
  .meta({ ref: 'createSecretRequest' })

export type CreateSecretRequest = z.infer<typeof CreateSecretRequestSchema>

export const RegisterEmailRequestSchema = z
  .object({
    application_ids: z
      .object({})
      .meta({
        description:
          "An optional array of additional ApplicationID's that the value is to be assigned to.",
        examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'An optional name to be attached to this binding',
        examples: ['my-email-link'],
      })
      .exactOptional(),
    provider: z
      .literal('email')
      .meta({
        description: 'The delivery method by which the value would be assigned. Always `email`',
        examples: ['email'],
      }),
    value: z
      .email()
      .meta({
        description: 'The email adress to attach to the application(s)',
        examples: ['bob@company.com'],
      }),
  })
  .meta({ ref: 'registerEmailRequest' })

export type RegisterEmailRequest = z.infer<typeof RegisterEmailRequestSchema>

export const RegisterEmailResponseSchema = z
  .object({
    application_ids: z
      .array(z.string())
      .meta({
        description: 'An array of ApplicationID strings attached to the value provided.',
        examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'An optional name to be attached to this binding',
        examples: ['optionalName'],
      })
      .exactOptional(),
    provider: z
      .literal('email')
      .meta({ description: 'Enum identifer of provider type.', examples: ['email'] })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'Value given to the provider to attach to the Application IDs.',
        examples: ['alice@company.com'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'registerEmailResponse' })

export type RegisterEmailResponse = z.infer<typeof RegisterEmailResponseSchema>

export const SecretMgmtLinksSchema = z
  .object({
    self: z
      .object({
        href: z.string().meta({ description: 'The URI for this resource' }).exactOptional(),
      })
      .meta({ description: 'This resource' })
      .exactOptional(),
  })
  .meta({ description: 'Links related to this resource' })
  .meta({ ref: 'secretMgmtLinks' })

export type SecretMgmtLinks = z.infer<typeof SecretMgmtLinksSchema>

export const SecretInfoSchema = z
  .object({
    _links: SecretMgmtLinksSchema.exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'Creation date/time for this secret',
        examples: ['2017-03-02T16:34:49Z'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Secret ID', examples: ['ad6dc56f-07b5-46e1-a527-85530e625800'] })
      .exactOptional(),
  })
  .meta({ ref: 'secretInfo' })

export type SecretInfo = z.infer<typeof SecretInfoSchema>

export const SuccessSchema = z
  .object({
    'error-code': z
      .any()
      .meta({ examples: ['200'] })
      .exactOptional(),
    'error-code-label': z
      .any()
      .meta({ examples: ['success'] })
      .exactOptional(),
  })
  .meta({ ref: 'success' })

export type Success = z.infer<typeof SuccessSchema>

export const TopupRequestSchema = z
  .object({
    trx: z
      .string()
      .meta({
        description:
          'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
        examples: ['8ef2447e69604f642ae59363aa5f781b'],
      }),
  })
  .meta({ ref: 'topupRequest' })

export type TopupRequest = z.infer<typeof TopupRequestSchema>

export const APIKeyParamsSchema = resolver(z.string())
export const ApiKeyForAuthParamsSchema = resolver(z.string().meta({ examples: ['abcd1234'] }))
export const ApiSecretForAuthParamsSchema = resolver(
  z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
)
export const SecretIdParamsSchema = resolver(z.string())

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
        z.object({
          detail: z
            .string()
            .meta({
              description: 'More detail regarding this error, including the expected value',
              examples: ['You did not provide correct credentials.'],
            })
            .exactOptional(),
          instance: z
            .string()
            .meta({
              description: 'Internal Trace ID',
              examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
            })
            .exactOptional(),
          title: z
            .string()
            .meta({ description: 'Description of the error', examples: ['Unauthorized'] })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'URL for further information',
              examples: ['https://developer.nexmo.com/api-errors#unauthorized'],
            })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'Credentials are missing or invalid',
}
