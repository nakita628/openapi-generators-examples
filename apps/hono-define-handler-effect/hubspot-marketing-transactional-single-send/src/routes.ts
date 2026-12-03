import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token used to retrieve the next page of results. It indicates the position after the last item on the current page.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the URL link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const SmtpApiTokenViewSchema = Schema.Struct({
  campaignName: Schema.String.annotate({
    description: 'A name for the campaign tied to the token.',
    jsonSchemaExamples: [null],
  }),
  createContact: Schema.Boolean.annotate({
    description: 'Indicates whether a contact should be created for email recipients.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp generated when a token is created.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'Email address of the user that sent the token creation request.',
    jsonSchemaExamples: [null],
  }),
  emailCampaignId: Schema.String.annotate({
    description: 'Identifier assigned to the campaign provided in the token creation request.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'User name to log into the HubSpot SMTP server.',
    jsonSchemaExamples: [null],
  }),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Password used to log into the HubSpot SMTP server.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type SmtpApiTokenView = Schema.Schema.Type<typeof SmtpApiTokenViewSchema>

export const CollectionResponseSmtpApiTokenViewForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(SmtpApiTokenViewSchema).annotate({
    description:
      'An array of SMTP API token objects, each representing a token with its associated details.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseSmtpApiTokenViewForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseSmtpApiTokenViewForwardPagingSchema
>

export const EventIdViewSchema = Schema.Struct({
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time of event creation.', jsonSchemaExamples: [null] }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of event.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type EventIdView = Schema.Schema.Type<typeof EventIdViewSchema>

export const EmailSendStatusViewSchema = Schema.Struct({
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when the send was completed.', jsonSchemaExamples: [null] }),
  ),
  eventId: Schema.optionalKey(EventIdViewSchema),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when the send was requested.', jsonSchemaExamples: [null] }),
  ),
  sendResult: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Result of the send.', jsonSchemaExamples: [null] }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when the send began processing.', jsonSchemaExamples: [null] }),
  ),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'Status of the send request.',
    jsonSchemaExamples: [null],
  }),
  statusId: Schema.String.annotate({
    description: 'Identifier used to query the status of the send.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type EmailSendStatusView = Schema.Schema.Type<typeof EmailSendStatusViewSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PublicSingleSendEmailSchema = Schema.Struct({
  bcc: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'List of email addresses to send as Bcc.',
    jsonSchemaExamples: [null],
  }),
  cc: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'List of email addresses to send as Cc.',
    jsonSchemaExamples: [null],
  }),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The From header for the email.',
      jsonSchemaExamples: [null],
    }),
  ),
  replyTo: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'List of Reply-To header values for the email.',
    jsonSchemaExamples: [null],
  }),
  sendId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID for a particular send. No more than one email will be sent per sendId.',
      jsonSchemaExamples: [null],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recipient of the email.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSingleSendEmail = Schema.Schema.Type<typeof PublicSingleSendEmailSchema>

export const PublicSingleSendRequestEggSchema = Schema.Struct({
  contactProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'The contactProperties field is a map of contact property values. Each contact property value contains a name and value property. Each property will get set on the contact record and will be visible in the template under {{ contact.NAME }}. Use these properties when you want to set a contact property while you’re sending the email. For example, when sending a reciept you may want to set a last_paid_date property, as the sending of the receipt will have information about the last payment.',
    jsonSchemaExamples: [null],
  }),
  customProperties: Schema.Record(
    Schema.String,
    Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'The customProperties field is a map of property values. Each property value contains a name and value property. Each property will be visible in the template under {{ custom.NAME }}.\nNote: Custom properties do not currently support arrays. To provide a listing in an email, one workaround is to build an HTML list (either with tables or ul) and specify it as a custom property.',
    jsonSchemaExamples: [null],
  }),
  emailId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The content ID for the transactional email, which can be found in email tool UI.',
      jsonSchemaExamples: [null],
    }),
  message: PublicSingleSendEmailSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSingleSendRequestEgg = Schema.Schema.Type<typeof PublicSingleSendRequestEggSchema>

export const SmtpApiTokenRequestEggSchema = Schema.Struct({
  campaignName: Schema.String.annotate({
    description: 'A name for the campaign tied to the SMTP API token.',
    jsonSchemaExamples: [null],
  }),
  createContact: Schema.Boolean.annotate({
    description: 'Indicates whether a contact should be created for email recipients.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SmtpApiTokenRequestEgg = Schema.Schema.Type<typeof SmtpApiTokenRequestEggSchema>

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
  json: Schema.toStandardSchemaV1(PublicSingleSendRequestEggSchema),
  response: Schema.toStandardSchemaV1(EmailSendStatusViewSchema),
})

export const getMarketingTransactional202609SmtpTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      campaignName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      emailCampaignId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseSmtpApiTokenViewForwardPagingSchema),
})

export const postMarketingTransactional202609SmtpTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SmtpApiTokenRequestEggSchema),
  response: Schema.toStandardSchemaV1(SmtpApiTokenViewSchema),
})

export const getMarketingTransactional202609SmtpTokensTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(SmtpApiTokenViewSchema),
})

export const deleteMarketingTransactional202609SmtpTokensTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const postMarketingTransactional202609SmtpTokensTokenIdPasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(SmtpApiTokenViewSchema),
})
