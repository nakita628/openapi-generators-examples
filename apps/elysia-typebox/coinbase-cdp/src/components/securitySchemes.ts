export const ApiKeyAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'A JWT signed using your CDP API Key Secret, encoded in base64. Refer to the [Generate Bearer Token](https://docs.cdp.coinbase.com/api-reference/v2/authentication#2-generate-bearer-token) section of our Authentication docs for information on how to generate your Bearer Token.',
} as const

export const EndUserAuthSecurityScheme = {
  'x-audience': 'public',
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    "A JWT signed using the developer's own JWT private key (in the case of JWT authentication), or an end user JWT signed by CDP, encoded in base64. This is used for End User Account APIs.",
} as const

export const UnauthenticatedSecurityScheme = {
  'x-audience': 'public',
  type: 'http',
  scheme: 'none',
  description:
    'This security scheme is used for APIs that do not require authentication, such as End User Auth flows used to initiate authentication or public, read-only endpoints.',
} as const

export const WebhookSignatureSecurityScheme = {
  'x-audience': 'public',
  type: 'apiKey',
  in: 'header',
  name: 'X-Webhook-Signature',
  description:
    'HMAC-SHA256 signature supplied on every webhook delivery. The signature is computed from the raw request body using the webhook secret supplied during creation of the webhook subscription.\n\nWebhook receivers can cryptographically verify this header before processing the event to ensure the authenticity of the webhook delivery.\n\nRefer to [the verify signatures documentation](https://docs.cdp.coinbase.com/webhooks/verify-signatures) to learn details about the full payload and the exact verification algorithm.\n\n`X-Hook0-Signature` is deprecated and will eventually be removed. Use `X-Webhook-Signature` going forward. Both headers are sent with identical values and use the same verification algorithm and webhook secret.\n\nThis scheme applies to webhook delivery (outbound POSTs from CDP to your endpoint), not to inbound CDP API requests.',
} as const
