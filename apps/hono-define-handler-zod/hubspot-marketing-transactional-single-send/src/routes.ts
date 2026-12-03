import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used to retrieve the next page of results. It indicates the position after the last item on the current page.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string containing the URL link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const SmtpApiTokenViewSchema = z
  .object({
    campaignName: z
      .string()
      .meta({ description: 'A name for the campaign tied to the token.', examples: [null] }),
    createContact: z
      .boolean()
      .meta({
        description: 'Indicates whether a contact should be created for email recipients.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp generated when a token is created.', examples: [null] }),
    createdBy: z
      .string()
      .meta({
        description: 'Email address of the user that sent the token creation request.',
        examples: [null],
      }),
    emailCampaignId: z
      .string()
      .meta({
        description: 'Identifier assigned to the campaign provided in the token creation request.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'User name to log into the HubSpot SMTP server.', examples: [null] }),
    password: z
      .string()
      .meta({ description: 'Password used to log into the HubSpot SMTP server.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SmtpApiTokenView = z.infer<typeof SmtpApiTokenViewSchema>

export const CollectionResponseSmtpApiTokenViewForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(SmtpApiTokenViewSchema)
      .meta({
        description:
          'An array of SMTP API token objects, each representing a token with its associated details.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseSmtpApiTokenViewForwardPaging = z.infer<
  typeof CollectionResponseSmtpApiTokenViewForwardPagingSchema
>

export const EventIdViewSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of event creation.', examples: [null] }),
    id: z.uuid().meta({ description: 'Identifier of event.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type EventIdView = z.infer<typeof EventIdViewSchema>

export const EmailSendStatusViewSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the send was completed.', examples: [null] })
      .exactOptional(),
    eventId: EventIdViewSchema.exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the send was requested.', examples: [null] })
      .exactOptional(),
    sendResult: z
      .enum([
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
      ])
      .meta({ description: 'Result of the send.', examples: [null] })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the send began processing.', examples: [null] })
      .exactOptional(),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of the send request.', examples: [null] }),
    statusId: z
      .string()
      .meta({ description: 'Identifier used to query the status of the send.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type EmailSendStatusView = z.infer<typeof EmailSendStatusViewSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const PublicSingleSendEmailSchema = z
  .object({
    bcc: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'List of email addresses to send as Bcc.', examples: [null] }),
    cc: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'List of email addresses to send as Cc.', examples: [null] }),
    from: z
      .string()
      .meta({ description: 'The From header for the email.', examples: [null] })
      .exactOptional(),
    replyTo: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'List of Reply-To header values for the email.', examples: [null] }),
    sendId: z
      .string()
      .meta({
        description: 'ID for a particular send. No more than one email will be sent per sendId.',
        examples: [null],
      })
      .exactOptional(),
    to: z
      .string()
      .meta({ description: 'The recipient of the email.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicSingleSendEmail = z.infer<typeof PublicSingleSendEmailSchema>

export const PublicSingleSendRequestEggSchema = z
  .object({
    contactProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The contactProperties field is a map of contact property values. Each contact property value contains a name and value property. Each property will get set on the contact record and will be visible in the template under {{ contact.NAME }}. Use these properties when you want to set a contact property while you’re sending the email. For example, when sending a reciept you may want to set a last_paid_date property, as the sending of the receipt will have information about the last payment.',
        examples: [null],
      }),
    customProperties: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'The customProperties field is a map of property values. Each property value contains a name and value property. Each property will be visible in the template under {{ custom.NAME }}.\nNote: Custom properties do not currently support arrays. To provide a listing in an email, one workaround is to build an HTML list (either with tables or ul) and specify it as a custom property.',
        examples: [null],
      }),
    emailId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The content ID for the transactional email, which can be found in email tool UI.',
        examples: [null],
      }),
    message: PublicSingleSendEmailSchema,
  })
  .meta({ examples: [null] })

export type PublicSingleSendRequestEgg = z.infer<typeof PublicSingleSendRequestEggSchema>

export const SmtpApiTokenRequestEggSchema = z
  .object({
    campaignName: z
      .string()
      .meta({
        description: 'A name for the campaign tied to the SMTP API token.',
        examples: [null],
      }),
    createContact: z
      .boolean()
      .meta({
        description: 'Indicates whether a contact should be created for email recipients.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SmtpApiTokenRequestEgg = z.infer<typeof SmtpApiTokenRequestEggSchema>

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
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    campaignName: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    emailCampaignId: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseSmtpApiTokenViewForwardPagingSchema,
})

export const postMarketingTransactional202609SmtpTokensHandler = defineHandler({
  json: SmtpApiTokenRequestEggSchema,
  response: SmtpApiTokenViewSchema,
})

export const getMarketingTransactional202609SmtpTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string().meta({ examples: [null] }) }),
  response: SmtpApiTokenViewSchema,
})

export const deleteMarketingTransactional202609SmtpTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string().meta({ examples: [null] }) }),
})

export const postMarketingTransactional202609SmtpTokensTokenIdPasswordResetHandler = defineHandler({
  param: z.object({ tokenId: z.string().meta({ examples: [null] }) }),
  response: SmtpApiTokenViewSchema,
})
