import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EventIdViewSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of event creation.'),
  id: type('string.uuid').describe('Identifier of event.'),
}).configure({ ref: 'EventIdView' })

export type EventIdView = typeof EventIdViewSchema.infer

export const EmailSendStatusViewSchema = type({
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the send was completed.'),
  'eventId?': EventIdViewSchema,
  'message?': type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the send was requested.'),
  'sendResult?': type
    .enumerated(
      'ADDRESS_LIST_BOMBED',
      'ADDRESS_ONLY_ACCEPTED_ON_PROD',
      'ADDRESS_OPTED_OUT',
      'ATTACHMENT_DOWNLOAD_QUEUE_FULL',
      'BLOCKED_ADDRESS',
      'BLOCKED_DOMAIN',
      'BRAND_RECIPIENT_FATIGUE_SUPPRESSED',
      'CAMPAIGN_CANCELLED',
      'CANCELLED_ABUSE',
      'CONTACT_VIEW_PERMISSION',
      'CORRUPT_INPUT',
      'EMAIL_DISABLED',
      'EMAIL_UNCONFIRMED',
      'GDPR_DOI_ENABLED',
      'GRAYMAIL_SUPPRESSED',
      'HUBL_LIMIT_EXCEEDED',
      'IDEMPOTENT_FAIL',
      'IDEMPOTENT_IGNORE',
      'INVALID_APP_ID_ATTRIBUTION',
      'INVALID_FROM_ADDRESS',
      'INVALID_TO_ADDRESS',
      'LOW_CONTACT_QUALITY_SCORE',
      'MARKETING_ACTIVATION_DISALLOWED',
      'MISSING_CONTENT',
      'MISSING_REQUIRED_PARAMETER',
      'MISSING_TEMPLATE_PROPERTIES',
      'MTA_IGNORE',
      'NON_MARKETABLE_CONTACT',
      'PORTAL_AUTHENTICATION_FAILURE',
      'PORTAL_EXPIRED',
      'PORTAL_MISSING_MARKETING_SCOPE',
      'PORTAL_NOT_AUTHORIZED_FOR_APPLICATION',
      'PORTAL_OVER_LIMIT',
      'PORTAL_SUSPENDED',
      'PREVIOUS_SPAM',
      'PREVIOUSLY_BOUNCED',
      'PREVIOUSLY_UNSUBSCRIBED_BRAND',
      'PREVIOUSLY_UNSUBSCRIBED_BUSINESS_UNIT',
      'PREVIOUSLY_UNSUBSCRIBED_MESSAGE',
      'PREVIOUSLY_UNSUBSCRIBED_PORTAL',
      'QUARANTINED_ADDRESS',
      'QUEUED',
      'RECIPIENT_FATIGUE_SUPPRESSED',
      'RECIPIENT_SEND_LIMIT_EXCEEDED',
      'SENT',
      'TEMPLATE_RENDER_EXCEPTION',
      'THROTTLED',
      'TOO_MANY_RECIPIENTS',
      'UBB_GOVERNANCE_MISSING',
      'UNCONFIGURED_SENDING_DOMAIN',
      'UNDELIVERABLE',
      'VALIDATION_FAILED',
    )
    .describe('Result of the send.'),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the send began processing.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'Status of the send request.',
  ),
  statusId: type('string').describe('Identifier used to query the status of the send.'),
}).configure({ ref: 'EmailSendStatusView' })

export type EmailSendStatusView = typeof EmailSendStatusViewSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  )
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const PublicSingleSendEmailSchema = type({
  bcc: type('string[]').describe('List of email addresses to send as Bcc.'),
  cc: type('string[]').describe('List of email addresses to send as Cc.'),
  'from?': type('string').describe('The From header for the email.'),
  replyTo: type('string[]').describe('List of Reply-To header values for the email.'),
  'sendId?': type('string').describe(
    'ID for a particular send. No more than one email will be sent per sendId.',
  ),
  'to?': type('string').describe('The recipient of the email.'),
}).configure({ ref: 'PublicSingleSendEmail' })

export type PublicSingleSendEmail = typeof PublicSingleSendEmailSchema.infer

export const PublicSingleSendRequestEggSchema = type({
  contactProperties: type({ '[string]': 'string' }).describe(
    'The contactProperties field is a map of contact property values. Each contact property value contains a name and value property. Each property will get set on the contact record and will be visible in the template under {{ contact.NAME }}. Use these properties when you want to set a contact property while you’re sending the email. For example, when sending a receipt you may want to set a last_paid_date property, as the sending of the receipt will have information about the last payment.',
  ),
  customProperties: type({ '[string]': type({}) }).describe(
    'The customProperties field is a map of property values. Each property value contains a name and value property. Each property will be visible in the template under {{ custom.NAME }}.\nNote: Custom properties do not currently support arrays. To provide a listing in an email, one workaround is to build an HTML list (either with tables or ul) and specify it as a custom property.',
  ),
  emailId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The content ID for the email, which can be found in email tool UI.'),
  message: PublicSingleSendEmailSchema,
}).configure({ ref: 'PublicSingleSendRequestEgg' })

export type PublicSingleSendRequestEgg = typeof PublicSingleSendRequestEggSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'marketing-email': '', 'transactional-email': '' },
    },
  },
  'x-hubspot-app-availability': {
    'marketing-email': { portal: ['public', 'private'], developer: false },
    'transactional-email': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
