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

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token used to retrieve the next page of results. It indicates the position after the last item on the current page.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string containing the URL link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const SmtpApiTokenViewSchema = Type.Object(
  {
    campaignName: Type.String({
      description: 'A name for the campaign tied to the token.',
      examples: [null],
    }),
    createContact: Type.Boolean({
      description: 'Indicates whether a contact should be created for email recipients.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp generated when a token is created.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'Email address of the user that sent the token creation request.',
      examples: [null],
    }),
    emailCampaignId: Type.String({
      description: 'Identifier assigned to the campaign provided in the token creation request.',
      examples: [null],
    }),
    id: Type.String({
      description: 'User name to log into the HubSpot SMTP server.',
      examples: [null],
    }),
    password: Type.Optional(
      Type.String({
        description: 'Password used to log into the HubSpot SMTP server.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SmtpApiTokenView', examples: [null] },
)

export type SmtpApiTokenView = Static<typeof SmtpApiTokenViewSchema>

export const CollectionResponseSmtpApiTokenViewForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(SmtpApiTokenViewSchema, {
      description:
        'An array of SMTP API token objects, each representing a token with its associated details.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseSmtpApiTokenViewForwardPaging', examples: [null] },
)

export type CollectionResponseSmtpApiTokenViewForwardPaging = Static<
  typeof CollectionResponseSmtpApiTokenViewForwardPagingSchema
>

export const EventIdViewSchema = Type.Object(
  {
    created: Type.String({
      format: 'date-time',
      description: 'Time of event creation.',
      examples: [null],
    }),
    id: Type.String({ format: 'uuid', description: 'Identifier of event.', examples: [null] }),
  },
  { ref: 'EventIdView', examples: [null] },
)

export type EventIdView = Static<typeof EventIdViewSchema>

export const EmailSendStatusViewSchema = Type.Object(
  {
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when the send was completed.',
        examples: [null],
      }),
    ),
    eventId: Type.Optional(EventIdViewSchema),
    message: Type.Optional(
      Type.String({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when the send was requested.',
        examples: [null],
      }),
    ),
    sendResult: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADDRESS_LIST_BOMBED'),
          Type.Literal('ADDRESS_ONLY_ACCEPTED_ON_PROD'),
          Type.Literal('ADDRESS_OPTED_OUT'),
          Type.Literal('ATTACHMENT_DOWNLOAD_QUEUE_FULL'),
          Type.Literal('BLOCKED_ADDRESS'),
          Type.Literal('BLOCKED_DOMAIN'),
          Type.Literal('BRAND_RECIPIENT_FATIGUE_SUPPRESSED'),
          Type.Literal('CAMPAIGN_CANCELLED'),
          Type.Literal('CANCELLED_ABUSE'),
          Type.Literal('CONTACT_VIEW_PERMISSION'),
          Type.Literal('CORRUPT_INPUT'),
          Type.Literal('EMAIL_DISABLED'),
          Type.Literal('EMAIL_UNCONFIRMED'),
          Type.Literal('GDPR_DOI_ENABLED'),
          Type.Literal('GRAYMAIL_SUPPRESSED'),
          Type.Literal('HUBL_LIMIT_EXCEEDED'),
          Type.Literal('IDEMPOTENT_FAIL'),
          Type.Literal('IDEMPOTENT_IGNORE'),
          Type.Literal('INVALID_APP_ID_ATTRIBUTION'),
          Type.Literal('INVALID_FROM_ADDRESS'),
          Type.Literal('INVALID_TO_ADDRESS'),
          Type.Literal('LOW_CONTACT_QUALITY_SCORE'),
          Type.Literal('MARKETING_ACTIVATION_DISALLOWED'),
          Type.Literal('MISSING_CONTENT'),
          Type.Literal('MISSING_REQUIRED_PARAMETER'),
          Type.Literal('MISSING_TEMPLATE_PROPERTIES'),
          Type.Literal('MTA_IGNORE'),
          Type.Literal('NON_MARKETABLE_CONTACT'),
          Type.Literal('PORTAL_AUTHENTICATION_FAILURE'),
          Type.Literal('PORTAL_EXPIRED'),
          Type.Literal('PORTAL_MISSING_MARKETING_SCOPE'),
          Type.Literal('PORTAL_NOT_AUTHORIZED_FOR_APPLICATION'),
          Type.Literal('PORTAL_OVER_LIMIT'),
          Type.Literal('PORTAL_SUSPENDED'),
          Type.Literal('PREVIOUS_SPAM'),
          Type.Literal('PREVIOUSLY_BOUNCED'),
          Type.Literal('PREVIOUSLY_UNSUBSCRIBED_BRAND'),
          Type.Literal('PREVIOUSLY_UNSUBSCRIBED_BUSINESS_UNIT'),
          Type.Literal('PREVIOUSLY_UNSUBSCRIBED_MESSAGE'),
          Type.Literal('PREVIOUSLY_UNSUBSCRIBED_PORTAL'),
          Type.Literal('QUARANTINED_ADDRESS'),
          Type.Literal('QUEUED'),
          Type.Literal('RECIPIENT_FATIGUE_SUPPRESSED'),
          Type.Literal('RECIPIENT_SEND_LIMIT_EXCEEDED'),
          Type.Literal('SENT'),
          Type.Literal('TEMPLATE_RENDER_EXCEPTION'),
          Type.Literal('THROTTLED'),
          Type.Literal('TOO_MANY_RECIPIENTS'),
          Type.Literal('UBB_GOVERNANCE_MISSING'),
          Type.Literal('UNCONFIGURED_SENDING_DOMAIN'),
          Type.Literal('UNDELIVERABLE'),
          Type.Literal('VALIDATION_FAILED'),
        ],
        { description: 'Result of the send.', examples: [null] },
      ),
    ),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when the send began processing.',
        examples: [null],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'Status of the send request.', examples: [null] },
    ),
    statusId: Type.String({
      description: 'Identifier used to query the status of the send.',
      examples: [null],
    }),
  },
  { ref: 'EmailSendStatusView', examples: [null] },
)

export type EmailSendStatusView = Static<typeof EmailSendStatusViewSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const PublicSingleSendEmailSchema = Type.Object(
  {
    bcc: Type.Array(Type.String({ examples: [null] }), {
      description: 'List of email addresses to send as Bcc.',
      examples: [null],
    }),
    cc: Type.Array(Type.String({ examples: [null] }), {
      description: 'List of email addresses to send as Cc.',
      examples: [null],
    }),
    from: Type.Optional(
      Type.String({ description: 'The From header for the email.', examples: [null] }),
    ),
    replyTo: Type.Array(Type.String({ examples: [null] }), {
      description: 'List of Reply-To header values for the email.',
      examples: [null],
    }),
    sendId: Type.Optional(
      Type.String({
        description: 'ID for a particular send. No more than one email will be sent per sendId.',
        examples: [null],
      }),
    ),
    to: Type.Optional(
      Type.String({ description: 'The recipient of the email.', examples: [null] }),
    ),
  },
  { ref: 'PublicSingleSendEmail', examples: [null] },
)

export type PublicSingleSendEmail = Static<typeof PublicSingleSendEmailSchema>

export const PublicSingleSendRequestEggSchema = Type.Object(
  {
    contactProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'The contactProperties field is a map of contact property values. Each contact property value contains a name and value property. Each property will get set on the contact record and will be visible in the template under {{ contact.NAME }}. Use these properties when you want to set a contact property while you’re sending the email. For example, when sending a reciept you may want to set a last_paid_date property, as the sending of the receipt will have information about the last payment.',
      examples: [null],
    }),
    customProperties: Type.Record(Type.String(), Type.Object({}, { examples: [null] }), {
      description:
        'The customProperties field is a map of property values. Each property value contains a name and value property. Each property will be visible in the template under {{ custom.NAME }}.\nNote: Custom properties do not currently support arrays. To provide a listing in an email, one workaround is to build an HTML list (either with tables or ul) and specify it as a custom property.',
      examples: [null],
    }),
    emailId: Type.Integer({
      description:
        'The content ID for the transactional email, which can be found in email tool UI.',
      examples: [null],
    }),
    message: PublicSingleSendEmailSchema,
  },
  { ref: 'PublicSingleSendRequestEgg', examples: [null] },
)

export type PublicSingleSendRequestEgg = Static<typeof PublicSingleSendRequestEggSchema>

export const SmtpApiTokenRequestEggSchema = Type.Object(
  {
    campaignName: Type.String({
      description: 'A name for the campaign tied to the SMTP API token.',
      examples: [null],
    }),
    createContact: Type.Boolean({
      description: 'Indicates whether a contact should be created for email recipients.',
      examples: [null],
    }),
  },
  { ref: 'SmtpApiTokenRequestEgg', examples: [null] },
)

export type SmtpApiTokenRequestEgg = Static<typeof SmtpApiTokenRequestEggSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'transactional-email': '' },
    },
  },
  'x-hubspot-app-availability': {
    'transactional-email': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
