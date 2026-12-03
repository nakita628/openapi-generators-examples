import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token used to retrieve the next page of results. It indicates the position after the last item on the current page.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const SmtpApiTokenViewSchema = t.Object(
  {
    campaignName: t.String({
      example: null,
      description: 'A name for the campaign tied to the token.',
    }),
    createContact: t.Boolean({
      example: null,
      description: 'Indicates whether a contact should be created for email recipients.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'Timestamp generated when a token is created.',
    }),
    createdBy: t.String({
      example: null,
      description: 'Email address of the user that sent the token creation request.',
    }),
    emailCampaignId: t.String({
      example: null,
      description: 'Identifier assigned to the campaign provided in the token creation request.',
    }),
    id: t.String({ example: null, description: 'User name to log into the HubSpot SMTP server.' }),
    password: t.Optional(
      t.String({
        example: null,
        description: 'Password used to log into the HubSpot SMTP server.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponseSmtpApiTokenViewForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(SmtpApiTokenViewSchema, {
      example: null,
      description:
        'An array of SMTP API token objects, each representing a token with its associated details.',
    }),
  },
  { example: null },
)

export const EventIdViewSchema = t.Object(
  {
    created: t.Date({ example: null, description: 'Time of event creation.' }),
    id: t.String({ format: 'uuid', example: null, description: 'Identifier of event.' }),
  },
  { example: null },
)

export const EmailSendStatusViewSchema = t.Object(
  {
    completedAt: t.Optional(
      t.Date({ example: null, description: 'Time when the send was completed.' }),
    ),
    eventId: t.Optional(EventIdViewSchema),
    message: t.Optional(
      t.String({
        example: null,
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'Time when the send was requested.' }),
    ),
    sendResult: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: null, description: 'Result of the send.', default: undefined },
      ),
    ),
    startedAt: t.Optional(
      t.Date({ example: null, description: 'Time when the send began processing.' }),
    ),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'Status of the send request.',
      default: undefined,
    }),
    statusId: t.String({
      example: null,
      description: 'Identifier used to query the status of the send.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PublicSingleSendEmailSchema = t.Object(
  {
    bcc: t.Array(t.String({ example: null }), {
      example: null,
      description: 'List of email addresses to send as Bcc.',
    }),
    cc: t.Array(t.String({ example: null }), {
      example: null,
      description: 'List of email addresses to send as Cc.',
    }),
    from: t.Optional(t.String({ example: null, description: 'The From header for the email.' })),
    replyTo: t.Array(t.String({ example: null }), {
      example: null,
      description: 'List of Reply-To header values for the email.',
    }),
    sendId: t.Optional(
      t.String({
        example: null,
        description: 'ID for a particular send. No more than one email will be sent per sendId.',
      }),
    ),
    to: t.Optional(t.String({ example: null, description: 'The recipient of the email.' })),
  },
  { example: null },
)

export const PublicSingleSendRequestEggSchema = t.Object(
  {
    contactProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'The contactProperties field is a map of contact property values. Each contact property value contains a name and value property. Each property will get set on the contact record and will be visible in the template under {{ contact.NAME }}. Use these properties when you want to set a contact property while you’re sending the email. For example, when sending a reciept you may want to set a last_paid_date property, as the sending of the receipt will have information about the last payment.',
    }),
    customProperties: t.Record(t.String(), t.Object({}, { example: null }), {
      example: null,
      description:
        'The customProperties field is a map of property values. Each property value contains a name and value property. Each property will be visible in the template under {{ custom.NAME }}.\nNote: Custom properties do not currently support arrays. To provide a listing in an email, one workaround is to build an HTML list (either with tables or ul) and specify it as a custom property.',
    }),
    emailId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The content ID for the transactional email, which can be found in email tool UI.',
    }),
    message: PublicSingleSendEmailSchema,
  },
  { example: null },
)

export const SmtpApiTokenRequestEggSchema = t.Object(
  {
    campaignName: t.String({
      example: null,
      description: 'A name for the campaign tied to the SMTP API token.',
    }),
    createContact: t.Boolean({
      example: null,
      description: 'Indicates whether a contact should be created for email recipients.',
    }),
  },
  { example: null },
)
