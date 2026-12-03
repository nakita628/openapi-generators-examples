import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token used to retrieve the next page of results. It indicates the position after the last item on the current page.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the URL link to the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const SmtpApiTokenViewSchema = v.pipe(
  v.object({
    campaignName: v.pipe(
      v.string(),
      v.description('A name for the campaign tied to the token.'),
      v.metadata({ examples: [null] }),
    ),
    createContact: v.pipe(
      v.boolean(),
      v.description('Indicates whether a contact should be created for email recipients.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp generated when a token is created.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('Email address of the user that sent the token creation request.'),
      v.metadata({ examples: [null] }),
    ),
    emailCampaignId: v.pipe(
      v.string(),
      v.description('Identifier assigned to the campaign provided in the token creation request.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('User name to log into the HubSpot SMTP server.'),
      v.metadata({ examples: [null] }),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description('Password used to log into the HubSpot SMTP server.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SmtpApiTokenView = v.InferOutput<typeof SmtpApiTokenViewSchema>

export const CollectionResponseSmtpApiTokenViewForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(SmtpApiTokenViewSchema),
      v.description(
        'An array of SMTP API token objects, each representing a token with its associated details.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseSmtpApiTokenViewForwardPaging = v.InferOutput<
  typeof CollectionResponseSmtpApiTokenViewForwardPagingSchema
>

export const EventIdViewSchema = v.pipe(
  v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time of event creation.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of event.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type EventIdView = v.InferOutput<typeof EventIdViewSchema>

export const EmailSendStatusViewSchema = v.pipe(
  v.object({
    completedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time when the send was completed.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventId: v.optional(EventIdViewSchema),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time when the send was requested.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sendResult: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Result of the send.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    startedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time when the send began processing.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description('Status of the send request.'),
      v.metadata({ examples: [null] }),
    ),
    statusId: v.pipe(
      v.string(),
      v.description('Identifier used to query the status of the send.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type EmailSendStatusView = v.InferOutput<typeof EmailSendStatusViewSchema>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PublicSingleSendEmailSchema = v.pipe(
  v.object({
    bcc: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('List of email addresses to send as Bcc.'),
      v.metadata({ examples: [null] }),
    ),
    cc: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('List of email addresses to send as Cc.'),
      v.metadata({ examples: [null] }),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description('The From header for the email.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    replyTo: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('List of Reply-To header values for the email.'),
      v.metadata({ examples: [null] }),
    ),
    sendId: v.optional(
      v.pipe(
        v.string(),
        v.description('ID for a particular send. No more than one email will be sent per sendId.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.description('The recipient of the email.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSingleSendEmail = v.InferOutput<typeof PublicSingleSendEmailSchema>

export const PublicSingleSendRequestEggSchema = v.pipe(
  v.object({
    contactProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The contactProperties field is a map of contact property values. Each contact property value contains a name and value property. Each property will get set on the contact record and will be visible in the template under {{ contact.NAME }}. Use these properties when you want to set a contact property while you’re sending the email. For example, when sending a reciept you may want to set a last_paid_date property, as the sending of the receipt will have information about the last payment.',
      ),
      v.metadata({ examples: [null] }),
    ),
    customProperties: v.pipe(
      v.record(v.string(), v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
      v.description(
        'The customProperties field is a map of property values. Each property value contains a name and value property. Each property will be visible in the template under {{ custom.NAME }}.\nNote: Custom properties do not currently support arrays. To provide a listing in an email, one workaround is to build an HTML list (either with tables or ul) and specify it as a custom property.',
      ),
      v.metadata({ examples: [null] }),
    ),
    emailId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The content ID for the transactional email, which can be found in email tool UI.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: PublicSingleSendEmailSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSingleSendRequestEgg = v.InferOutput<typeof PublicSingleSendRequestEggSchema>

export const SmtpApiTokenRequestEggSchema = v.pipe(
  v.object({
    campaignName: v.pipe(
      v.string(),
      v.description('A name for the campaign tied to the SMTP API token.'),
      v.metadata({ examples: [null] }),
    ),
    createContact: v.pipe(
      v.boolean(),
      v.description('Indicates whether a contact should be created for email recipients.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SmtpApiTokenRequestEgg = v.InferOutput<typeof SmtpApiTokenRequestEggSchema>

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postMarketingTransactional202609SingleEmailSendHandler = defineHandler({
  json: PublicSingleSendRequestEggSchema,
  response: EmailSendStatusViewSchema,
})

export const getMarketingTransactional202609SmtpTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      campaignName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      emailCampaignId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseSmtpApiTokenViewForwardPagingSchema,
})

export const postMarketingTransactional202609SmtpTokensHandler = defineHandler({
  json: SmtpApiTokenRequestEggSchema,
  response: SmtpApiTokenViewSchema,
})

export const getMarketingTransactional202609SmtpTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: SmtpApiTokenViewSchema,
})

export const deleteMarketingTransactional202609SmtpTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
})

export const postMarketingTransactional202609SmtpTokensTokenIdPasswordResetHandler = defineHandler({
  param: v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: SmtpApiTokenViewSchema,
})
