import { t } from 'elysia'

export const ErrorAPIKeyNotFoundSchema = t.Object(
  {
    detail: t.String({
      example: "API key 'abc123' not found",
      description: 'More detail regarding this error, including the API key supplied',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid API Key', description: 'Description of the error' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors#invalid-api-key',
      description: 'URL for further information',
    }),
  },
  { description: 'This API key was not recognised' },
)

export const ErrorAuthenticationFailedSchema = t.Object(
  { 'error-code': t.Optional(t.Unknown()), 'error-code-label': t.Optional(t.Unknown()) },
  { description: 'Authentication Failed' },
)

export const ErrorAuthenticationFailedAccountBalanceSchema = t.Object(
  { 'error-code': t.Optional(t.Unknown()), 'error-code-label': t.Optional(t.Unknown()) },
  { description: 'Authentication Failed' },
)

export const ErrorAutoReloadNotEnabledSchema = t.Object(
  { 'error-code': t.Optional(t.Unknown()), 'error-code-label': t.Optional(t.Unknown()) },
  { description: 'Auto-Reload not enabled' },
)

export const ErrorSecretIDNotFoundSchema = t.Object(
  {
    detail: t.String({
      example: "ID '07239aeb-d756-4c32-a1de-cf64f8b21827' could not be found",
      description: 'More detail regarding this error, including the secret ID supplied',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid ID', description: 'Description of the error' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors#invalid-id',
      description: 'URL for further information',
    }),
  },
  { description: 'This secret ID was not recognised' },
)

export const AccountBalanceSchema = t.Object({
  autoReload: t.Optional(
    t.Union([t.Literal(true), t.Literal(false)], {
      example: false,
      description: 'Whether the account has auto-reloading enabled',
    }),
  ),
  value: t.Optional(
    t.Number({ example: 10.28, description: 'The balance of the account, in EUR' }),
  ),
})

export const AccountSettingsSchema = t.Object({
  'dr-callback-url': t.Optional(
    t.String({
      format: 'url',
      example: 'https://example.com/webhooks/delivery-receipt',
      description: 'The current or updated delivery receipt webhook URI',
    }),
  ),
  'max-calls-per-second': t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description: 'The maximum number of API calls per second.',
    }),
  ),
  'max-inbound-request': t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description: 'The maximum number of inbound messages per second.',
    }),
  ),
  'max-outbound-request': t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description: 'The maximum number of outbound messages per second.',
    }),
  ),
  'mo-callback-url': t.Optional(
    t.String({
      format: 'url',
      example: 'https://example.com/webhooks/inbound-sms',
      description: 'The current or updated inbound message webhook URI',
    }),
  ),
})

export const AccountSettingsRequestSchema = t.Object({
  drCallBackUrl: t.Optional(
    t.String({
      format: 'url',
      example: 'https://example.com/webhooks/delivery-receipt',
      description:
        'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
    }),
  ),
  moCallBackUrl: t.Optional(
    t.String({
      format: 'url',
      example: 'https://example.com/webhooks/inbound-sms',
      description:
        'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
    }),
  ),
})

export const CreateSecretRequestSchema = t.Object({
  secret: t.String({
    example: 'example-4PI-secret',
    description:
      'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
  }),
})

export const RegisterEmailRequestSchema = t.Object({
  application_ids: t.Optional(
    t.Object(
      {},
      {
        example: ['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3'],
        description:
          "An optional array of additional ApplicationID's that the value is to be assigned to.",
      },
    ),
  ),
  name: t.Optional(
    t.String({
      example: 'my-email-link',
      description: 'An optional name to be attached to this binding',
    }),
  ),
  provider: t.Literal('email', {
    example: 'email',
    description: 'The delivery method by which the value would be assigned. Always `email`',
  }),
  value: t.String({
    format: 'email',
    example: 'bob@company.com',
    description: 'The email adress to attach to the application(s)',
  }),
})

export const RegisterEmailResponseSchema = t.Object({
  application_ids: t.Optional(
    t.Array(t.String(), {
      example: ['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3'],
      description: 'An array of ApplicationID strings attached to the value provided.',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'optionalName',
      description: 'An optional name to be attached to this binding',
    }),
  ),
  provider: t.Optional(
    t.Literal('email', { example: 'email', description: 'Enum identifer of provider type.' }),
  ),
  value: t.Optional(
    t.String({
      example: 'alice@company.com',
      description: 'Value given to the provider to attach to the Application IDs.',
    }),
  ),
})

export const SecretMgmtLinksSchema = t.Object(
  {
    self: t.Optional(
      t.Object(
        { href: t.Optional(t.String({ description: 'The URI for this resource' })) },
        { description: 'This resource' },
      ),
    ),
  },
  { description: 'Links related to this resource' },
)

export const SecretInfoSchema = t.Object({
  _links: t.Optional(SecretMgmtLinksSchema),
  created_at: t.Optional(
    t.String({
      example: '2017-03-02T16:34:49Z',
      description: 'Creation date/time for this secret',
    }),
  ),
  id: t.Optional(
    t.String({ example: 'ad6dc56f-07b5-46e1-a527-85530e625800', description: 'Secret ID' }),
  ),
})

export const SuccessSchema = t.Object({
  'error-code': t.Optional(t.Unknown()),
  'error-code-label': t.Optional(t.Unknown()),
})

export const TopupRequestSchema = t.Object({
  trx: t.String({
    example: '8ef2447e69604f642ae59363aa5f781b',
    description:
      'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
  }),
})
