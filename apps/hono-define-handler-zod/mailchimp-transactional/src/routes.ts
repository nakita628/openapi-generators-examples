import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeySchema = z
  .strictObject({
    key: z
      .string()
      .meta({ description: 'A valid Mandrill API key', examples: ['ONzNrsmbtNXoIKyfPmjnig'] }),
  })
  .meta({
    description: 'API key field included in request bodies.',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
  })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ErrorSchema = z
  .strictObject({
    status: z.string().meta({ description: 'Status of the response, typically "error"' }),
    code: z.int().meta({ description: 'Numeric error code' }),
    name: z.string().meta({ description: 'Machine-friendly error name' }),
    message: z.string().meta({ description: 'Human-readable error message' }),
  })
  .meta({
    description: 'Standard error payload returned on API errors.',
    examples: [
      {
        status: 'error',
        code: -100,
        name: 'GeneralError',
        message: 'An unknown error occurred processing your request. Please try again later.',
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const ExportNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown export job',
  examples: [
    { status: 'error', code: 9, name: 'Unknown_Export', message: 'Unknown Export: abc123' },
  ],
})

export type ExportNotFoundError = z.infer<typeof ExportNotFoundErrorSchema>

export const IPInvalidCustomDnsErrorSchema = ErrorSchema.meta({
  description: 'Invalid custom DNS configuration',
  examples: [
    {
      status: 'error',
      code: 19,
      name: 'Invalid_CustomDNS',
      message:
        "The domain name is not configured for use as the dedicated IP's custom reverse DNS.",
    },
  ],
})

export type IPInvalidCustomDnsError = z.infer<typeof IPInvalidCustomDnsErrorSchema>

export const IPInvalidDeletePoolErrorSchema = ErrorSchema.meta({
  description: 'Cannot delete default pool or non-empty pool',
  examples: [
    {
      status: 'error',
      code: 17,
      name: 'Invalid_DeleteDefaultPool',
      message: 'You cannot delete your default pool',
    },
  ],
})

export type IPInvalidDeletePoolError = z.infer<typeof IPInvalidDeletePoolErrorSchema>

export const IPInvalidEmptyDefaultPoolErrorSchema = ErrorSchema.meta({
  description: 'Cannot leave default pool empty',
  examples: [
    {
      status: 'error',
      code: 16,
      name: 'Invalid_EmptyDefaultPool',
      message: 'You cannot remove the last IP from your default pool',
    },
  ],
})

export type IPInvalidEmptyDefaultPoolError = z.infer<typeof IPInvalidEmptyDefaultPoolErrorSchema>

export const IPNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown dedicated IP',
  examples: [
    {
      status: 'error',
      code: 13,
      name: 'Unknown_IP',
      message: 'No dedicated IP with address 127.0.0.1',
    },
  ],
})

export type IPNotFoundError = z.infer<typeof IPNotFoundErrorSchema>

export const IPOrPoolNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown IP or pool',
  examples: [
    { status: 'error', code: 13, name: 'Unknown_IP', message: 'No dedicated IP or pool found' },
  ],
})

export type IPOrPoolNotFoundError = z.infer<typeof IPOrPoolNotFoundErrorSchema>

export const IPPoolNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown IP pool',
  examples: [
    { status: 'error', code: 15, name: 'Unknown_Pool', message: 'No pool named main-pool' },
  ],
})

export type IPPoolNotFoundError = z.infer<typeof IPPoolNotFoundErrorSchema>

export const InboundDomainNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown inbound domain',
  examples: [
    {
      status: 'error',
      code: 8,
      name: 'Unknown_InboundDomain',
      message: 'Unknown Inbound Domain: mandrill.com',
    },
  ],
})

export type InboundDomainNotFoundError = z.infer<typeof InboundDomainNotFoundErrorSchema>

export const InboundRouteNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown inbound route',
  examples: [
    {
      status: 'error',
      code: 22,
      name: 'Unknown_InboundRoute',
      message: 'No route exists with the id 1234',
    },
  ],
})

export type InboundRouteNotFoundError = z.infer<typeof InboundRouteNotFoundErrorSchema>

export const InvalidKeyErrorSchema = z
  .intersection(
    ErrorSchema,
    z.object({
      name: z.literal('Invalid_Key').exactOptional(),
      code: z.literal(401).exactOptional(),
    }),
  )
  .meta({
    description: 'The provided API key is not valid or is missing.',
    examples: [{ status: 'error', code: 401, name: 'Invalid_Key', message: 'Invalid API key' }],
  })

export type InvalidKeyError = z.infer<typeof InvalidKeyErrorSchema>

export const MctemplateInvalidVersionErrorSchema = ErrorSchema.meta({
  description: 'Invalid mc_template_version parameter',
  examples: [
    {
      status: 'error',
      code: 400,
      name: 'Invalid_Version',
      message: 'mc_template_version must be either "draft" or "published"',
    },
  ],
})

export type MctemplateInvalidVersionError = z.infer<typeof MctemplateInvalidVersionErrorSchema>

export const MctemplateNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Mailchimp template not found',
  examples: [
    {
      status: 'error',
      code: 11,
      name: 'Unknown_Message',
      message: 'No Mailchimp template found with id 12345',
    },
  ],
})

export type MctemplateNotFoundError = z.infer<typeof MctemplateNotFoundErrorSchema>

export const MessageNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Message not found',
  examples: [
    {
      status: 'error',
      code: 11,
      name: 'Unknown_Message',
      message: 'No message exists with the id McyuzyCS5M3bubeGPP-XVA',
    },
  ],
})

export type MessageNotFoundError = z.infer<typeof MessageNotFoundErrorSchema>

export const MessageServiceUnavailableErrorSchema = ErrorSchema.meta({
  description: 'Service unavailable',
  examples: [
    {
      status: 'error',
      code: -2,
      name: 'ServiceUnavailable',
      message: 'Service Temporarily Unavailable',
    },
  ],
})

export type MessageServiceUnavailableError = z.infer<typeof MessageServiceUnavailableErrorSchema>

export const MessageSmsSubaccountNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown subaccount for SMS message',
  examples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
})

export type MessageSmsSubaccountNotFoundError = z.infer<
  typeof MessageSmsSubaccountNotFoundErrorSchema
>

export const MessageSubaccountNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown subaccount',
  examples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
})

export type MessageSubaccountNotFoundError = z.infer<typeof MessageSubaccountNotFoundErrorSchema>

export const MessageTemplateOrSubaccountNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Template or subaccount not found',
  examples: [
    {
      status: 'error',
      code: 5,
      name: 'Unknown_Template',
      message: 'No such template "MyTemplate"',
    },
  ],
})

export type MessageTemplateOrSubaccountNotFoundError = z.infer<
  typeof MessageTemplateOrSubaccountNotFoundErrorSchema
>

export const MetadataNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown metadata field',
  examples: [
    {
      status: 'error',
      code: 24,
      name: 'Unknown_MetadataField',
      message: 'Invalid metadata field name: group_id',
    },
  ],
})

export type MetadataNotFoundError = z.infer<typeof MetadataNotFoundErrorSchema>

export const PaymentRequiredErrorSchema = z
  .intersection(
    ErrorSchema,
    z.object({
      name: z.literal('PaymentRequired').exactOptional(),
      code: z.literal(10).exactOptional(),
    }),
  )
  .meta({
    description:
      'The account does not have the required paid plan or billing status to perform this action.',
    examples: [
      {
        status: 'error',
        code: 10,
        name: 'PaymentRequired',
        message: 'Email scheduling is only available for accounts with a positive balance.',
      },
    ],
  })

export type PaymentRequiredError = z.infer<typeof PaymentRequiredErrorSchema>

export const RejectEmailNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Email not found in rejection list or unknown subaccount',
  examples: [
    {
      status: 'error',
      code: 4,
      name: 'Invalid_Reject',
      message: 'Email address is not in the rejection list and is not invalid',
    },
  ],
})

export type RejectEmailNotFoundError = z.infer<typeof RejectEmailNotFoundErrorSchema>

export const RejectPhoneNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Phone number not found in rejection list or unknown subaccount',
  examples: [
    {
      status: 'error',
      code: 4,
      name: 'Invalid_Reject',
      message: 'Phone number is not in the rejection list',
    },
  ],
})

export type RejectPhoneNotFoundError = z.infer<typeof RejectPhoneNotFoundErrorSchema>

export const RejectSubaccountNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown subaccount',
  examples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
})

export type RejectSubaccountNotFoundError = z.infer<typeof RejectSubaccountNotFoundErrorSchema>

export const RequestLimitExceededErrorSchema = z
  .intersection(
    ErrorSchema,
    z.object({
      name: z.literal('RequestLimitExceeded').exactOptional(),
      code: z.literal(429).exactOptional(),
    }),
  )
  .meta({
    description: 'The request has been rate-limited. Slow down and retry after a brief delay.',
    examples: [
      {
        status: 'error',
        code: 429,
        name: 'RequestLimitExceeded',
        message: 'Too Many Requests attempted recently',
      },
    ],
  })

export type RequestLimitExceededError = z.infer<typeof RequestLimitExceededErrorSchema>

export const SenderCannotDeleteVerifiedErrorSchema = ErrorSchema.meta({
  description: 'Cannot delete verified sender domain',
  examples: [
    {
      status: 'error',
      code: 28,
      name: 'Invalid_Verified_Domain',
      message:
        'Cannot delete verified domain "example.com" via API - please login to confirm deletion',
    },
  ],
})

export type SenderCannotDeleteVerifiedError = z.infer<typeof SenderCannotDeleteVerifiedErrorSchema>

export const SenderDomainNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown sender domain',
  examples: [
    { status: 'error', code: 8, name: 'Unknown_Domain', message: 'No such domain "example.com"' },
  ],
})

export type SenderDomainNotFoundError = z.infer<typeof SenderDomainNotFoundErrorSchema>

export const SenderNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown sender',
  examples: [
    {
      status: 'error',
      code: 2,
      name: 'Unknown_Sender',
      message: 'No such sender "example@mandrill.com"',
    },
  ],
})

export type SenderNotFoundError = z.infer<typeof SenderNotFoundErrorSchema>

export const ServerErrorSchema = ErrorSchema.meta({
  description: 'An unexpected internal server error occurred.',
  examples: [
    {
      status: 'error',
      code: -1,
      name: 'GeneralError',
      message: 'An unknown error occurred processing your request. Please try again later.',
    },
  ],
})

export type ServerError = z.infer<typeof ServerErrorSchema>

export const SubaccountNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown subaccount',
  examples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
})

export type SubaccountNotFoundError = z.infer<typeof SubaccountNotFoundErrorSchema>

export const TagInvalidNameErrorSchema = ErrorSchema.meta({
  description: 'Invalid tag name',
  examples: [
    { status: 'error', code: 1, name: 'Invalid_Tag_Name', message: 'no such tag "mytag"' },
  ],
})

export type TagInvalidNameError = z.infer<typeof TagInvalidNameErrorSchema>

export const TemplateInvalidDataErrorSchema = ErrorSchema.meta({
  description: 'Invalid template data',
  examples: [
    {
      status: 'error',
      code: 6,
      name: 'Invalid_Template',
      message: 'A template with name "MyTemplate" already exists',
    },
  ],
})

export type TemplateInvalidDataError = z.infer<typeof TemplateInvalidDataErrorSchema>

export const TemplateNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Template not found',
  examples: [
    {
      status: 'error',
      code: 5,
      name: 'Unknown_Template',
      message: 'No such template "MyTemplate"',
    },
  ],
})

export type TemplateNotFoundError = z.infer<typeof TemplateNotFoundErrorSchema>

export const UrlCannotDeleteVerifiedErrorSchema = ErrorSchema.meta({
  description: 'Cannot delete verified tracking domain',
  examples: [
    {
      status: 'error',
      code: 29,
      name: 'Invalid_Verified_TrackingDomain',
      message:
        'Cannot delete verified tracking domain "track.example.com" via API - please login to confirm deletion',
    },
  ],
})

export type UrlCannotDeleteVerifiedError = z.infer<typeof UrlCannotDeleteVerifiedErrorSchema>

export const UrlInvalidDomainErrorSchema = ErrorSchema.meta({
  description: 'Invalid tracking domain',
  examples: [
    {
      status: 'error',
      code: 400,
      name: 'MC_Exception_InvalidTrackingDomain',
      message: "'invalid.example.com' contains characters that violate RFC-5321",
    },
  ],
})

export type UrlInvalidDomainError = z.infer<typeof UrlInvalidDomainErrorSchema>

export const UrlNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown tracking domain',
  examples: [
    {
      status: 'error',
      code: 21,
      name: 'Unknown_TrackingDomain',
      message: "No tracking domain exists with the name 'track.example.com'",
    },
  ],
})

export type UrlNotFoundError = z.infer<typeof UrlNotFoundErrorSchema>

export const ValidationErrorSchema = z
  .intersection(ErrorSchema, z.object({ name: z.literal('ValidationError').exactOptional() }))
  .meta({
    description: 'One or more request parameters failed validation.',
    examples: [
      {
        status: 'error',
        code: -2,
        name: 'ValidationError',
        message: 'Validation error: {\\"email\\":\\"Not a valid email address\\"}',
      },
    ],
  })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const WebhookNotFoundErrorSchema = ErrorSchema.meta({
  description: 'Unknown webhook',
  examples: [{ status: 'error', code: 3, name: 'Unknown_Webhook', message: 'Unknown hook ID 15' }],
})

export type WebhookNotFoundError = z.infer<typeof WebhookNotFoundErrorSchema>

export const MergeVarSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Merge variable name (case-insensitive, may not start with _)',
        examples: ['merge1'],
      })
      .exactOptional(),
    content: z
      .string()
      .meta({ description: 'Content value for the merge variable', examples: ['merge1 content'] })
      .exactOptional(),
  })
  .meta({ description: 'Merge variable for template content injection' })

export type MergeVar = z.infer<typeof MergeVarSchema>

export const SenderSchema = z
  .object({
    address: z
      .email()
      .meta({
        description: "The sender's email address",
        examples: ['sender.example@mandrillapp.com'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UTC timestamp when first seen', examples: ['2013-01-01 15:30:27'] })
      .exactOptional(),
    sent: z.int().meta({ description: 'Total messages sent by this sender' }).exactOptional(),
    hard_bounces: z
      .int()
      .meta({ description: 'Total number of hard bounces by this sender' })
      .exactOptional(),
    soft_bounces: z
      .int()
      .meta({ description: 'Total number of soft bounces by this sender' })
      .exactOptional(),
    rejects: z
      .int()
      .meta({ description: 'Total number of rejected messages by this sender' })
      .exactOptional(),
    complaints: z
      .int()
      .meta({ description: 'Total number of spam complaints for this sender' })
      .exactOptional(),
    unsubs: z
      .int()
      .meta({ description: 'Total number of unsubscribe requests for this sender' })
      .exactOptional(),
    opens: z
      .int()
      .meta({ description: 'Total number of times messages by this sender have been opened' })
      .exactOptional(),
    clicks: z
      .int()
      .meta({ description: 'Total number of tracked URL clicks by this sender' })
      .exactOptional(),
    unique_clicks: z
      .int()
      .meta({ description: 'Number of unique clicks for emails sent by this sender' })
      .exactOptional(),
    unique_opens: z
      .int()
      .meta({ description: 'Number of unique opens for emails sent by this sender' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a sending address used by the account.' })

export type Sender = z.infer<typeof SenderSchema>

export const StatsWindowSchema = z
  .strictObject({
    sent: z.int().meta({ description: 'Number of emails sent' }).exactOptional(),
    hard_bounces: z
      .int()
      .meta({ description: 'Number of emails that hard bounced' })
      .exactOptional(),
    soft_bounces: z
      .int()
      .meta({ description: 'Number of emails that soft bounced' })
      .exactOptional(),
    rejects: z.int().meta({ description: 'Number of emails rejected' }).exactOptional(),
    complaints: z.int().meta({ description: 'Number of spam complaints' }).exactOptional(),
    unsubs: z.int().meta({ description: 'Number of unsubscribe requests' }).exactOptional(),
    opens: z.int().meta({ description: 'Number of times emails were opened' }).exactOptional(),
    unique_opens: z.int().meta({ description: 'Number of unique opens' }).exactOptional(),
    clicks: z.int().meta({ description: 'Number of tracked URL clicks' }).exactOptional(),
    unique_clicks: z.int().meta({ description: 'Number of unique clicks' }).exactOptional(),
  })
  .meta({ description: 'Aggregate sending statistics for a time window' })

export type StatsWindow = z.infer<typeof StatsWindowSchema>

export const AllowlistsAddRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      email: z
        .email()
        .meta({
          description: 'An email address to add to the allowlist',
          examples: ['user@example.com'],
        }),
      comment: z
        .string()
        .max(255)
        .meta({
          description: 'An optional description of why the email was added to the allowlist',
          examples: ['Internal support address'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for adding an email to the allowlist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        comment: 'Internal support address',
      },
    ],
  })

export type AllowlistsAddRequest = z.infer<typeof AllowlistsAddRequestSchema>

export const AllowlistsAddResponseSchema = z
  .strictObject({
    email: z
      .email()
      .meta({ description: 'The email address you provided', examples: ['user@example.com'] }),
    added: z.boolean().meta({ description: 'Whether the operation succeeded', examples: [true] }),
  })
  .meta({
    description: 'Response for adding an email to the allowlist',
    examples: [{ email: 'user@example.com', added: true }],
  })

export type AllowlistsAddResponse = z.infer<typeof AllowlistsAddResponseSchema>

export const AllowlistsDeleteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      email: z
        .email()
        .meta({
          description: 'The email address to remove from the allowlist',
          examples: ['user@example.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for removing an email from the allowlist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com' }],
  })

export type AllowlistsDeleteRequest = z.infer<typeof AllowlistsDeleteRequestSchema>

export const AllowlistsDeleteResponseSchema = z
  .strictObject({
    email: z
      .email()
      .meta({
        description: 'The email address that was removed from the allowlist',
        examples: ['user@example.com'],
      }),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the address was deleted successfully', examples: [true] }),
  })
  .meta({
    description: 'Response for removing an email from the allowlist',
    examples: [{ email: 'user@example.com', deleted: true }],
  })

export type AllowlistsDeleteResponse = z.infer<typeof AllowlistsDeleteResponseSchema>

export const AllowlistsListRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      email: z
        .string()
        .meta({
          description: 'An optional email address or prefix to search by',
          examples: ['user'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for retrieving the allowlist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user' }],
  })

export type AllowlistsListRequest = z.infer<typeof AllowlistsListRequestSchema>

export const AllowlistsListResponseSchema = z
  .array(
    z.strictObject({
      email: z
        .email()
        .meta({
          description: 'The email address that is allowlisted',
          examples: ['user@example.com'],
        }),
      detail: z
        .string()
        .meta({
          description: 'A description of why the email was allowlisted',
          examples: ['Internal support address'],
        }),
      created_at: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
        .meta({
          description: 'When the email was added to the allowlist',
          examples: ['2013-01-01 15:30:32'],
        }),
    }),
  )
  .meta({
    description: 'Response containing up to 1000 allowlist entries',
    examples: [
      [
        {
          email: 'user@example.com',
          detail: 'Internal support address',
          created_at: '2013-01-01 15:30:32',
        },
        {
          email: 'support@example.com',
          detail: 'Customer support address',
          created_at: '2013-01-02 10:15:45',
        },
      ],
    ],
  })

export type AllowlistsListResponse = z.infer<typeof AllowlistsListResponseSchema>

export const ExportsActivityRequestSchema = z
  .object({
    key: ApiKeySchema,
    notify_email: z
      .email()
      .meta({
        description: 'Optional email address to notify when the export job has finished',
        examples: ['admin@example.com'],
      })
      .exactOptional(),
    date_from: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'Start date as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-01 12:53:01'],
      })
      .exactOptional(),
    date_to: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'End date as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-06 13:42:18'],
      })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'A tag name', examples: ['example-tag'] }))
      .meta({
        description:
          'Array of tag names to narrow the export to; will match messages that contain ANY of the tags',
        examples: [['example-tag']],
      })
      .exactOptional(),
    senders: z
      .array(
        z.email().meta({ description: 'A sender email address', examples: ['test@example.com'] }),
      )
      .meta({
        description: 'Array of sender email addresses to narrow the export to',
        examples: [['test@example.com']],
      })
      .exactOptional(),
    states: z
      .array(
        z
          .enum(['sent', 'rejected', 'bounced', 'soft-bounced', 'spam', 'unsub'])
          .meta({ description: 'A message state' }),
      )
      .meta({
        description:
          'Array of message states to narrow the export to; messages with ANY of the states will be included',
        examples: [['sent']],
      })
      .exactOptional(),
    api_keys: z
      .array(
        z
          .string()
          .meta({
            description: 'An API key associated with your account',
            examples: ['ONzNrsmbtNXoIKyfPmjnig'],
          }),
      )
      .meta({
        description:
          'Array of API keys to narrow the export to; messages sent with ANY of the keys will be included',
        examples: [['ONzNrsmbtNXoIKyfPmjnig']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request parameters for exporting activity history with optional filters' })

export type ExportsActivityRequest = z.infer<typeof ExportsActivityRequestSchema>

export const ExportSchema = z
  .object({
    id: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
      .meta({
        description: 'Unique identifier for this export job',
        examples: ['2013-01-01 12:20:28.13842'],
      }),
    created_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'Date and time the export job was created in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-01 12:30:28'],
      }),
    type: z
      .enum(['reject', 'whitelist', 'allowlist', 'activity'])
      .meta({ description: 'Type of export job', examples: ['reject'] }),
    finished_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .nullable()
      .meta({
        description:
          'Date and time the export job finished in UTC YYYY-MM-DD HH:MM:SS format, or null if not finished',
        examples: ['2013-01-01 12:35:28'],
      })
      .exactOptional(),
    state: z
      .enum(['waiting', 'working', 'complete', 'error'])
      .meta({ description: 'Current state of the export job', examples: ['waiting'] }),
    result_url: z
      .url()
      .nullable()
      .meta({
        description:
          'URL to download the export results when job is complete, or null if not ready',
        examples: ['https://example.com/export-results.zip'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Export job information including status and download URL when complete' })

export type Export = z.infer<typeof ExportSchema>

export const ExportsActivityResponseSchema = ExportSchema

export type ExportsActivityResponse = z.infer<typeof ExportsActivityResponseSchema>

export const ExportsAllowlistRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      notify_email: z
        .email()
        .meta({
          description: 'Optional email address to notify when the export job has finished',
          examples: ['admin@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for exporting the rejection allowlist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  })

export type ExportsAllowlistRequest = z.infer<typeof ExportsAllowlistRequestSchema>

export const ExportsAllowlistResponseSchema = ExportSchema

export type ExportsAllowlistResponse = z.infer<typeof ExportsAllowlistResponseSchema>

export const ExportsInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({ description: 'Export job identifier', examples: ['2013-01-01 12:20:28.13842'] }),
    }),
  )
  .meta({
    description: 'Request payload for retrieving export job information',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '2013-01-01 12:20:28.13842' }],
  })

export type ExportsInfoRequest = z.infer<typeof ExportsInfoRequestSchema>

export const ExportsInfoResponseSchema = ExportSchema

export type ExportsInfoResponse = z.infer<typeof ExportsInfoResponseSchema>

export const ExportsListRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing export jobs',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type ExportsListRequest = z.infer<typeof ExportsListRequestSchema>

export const ExportsListResponseSchema = z
  .array(ExportSchema)
  .meta({ description: 'List of export jobs for the account' })

export type ExportsListResponse = z.infer<typeof ExportsListResponseSchema>

export const ExportsRejectsRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      notify_email: z
        .email()
        .meta({
          description: 'Optional email address to notify when the export job has finished',
          examples: ['admin@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for exporting the rejection blacklist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  })

export type ExportsRejectsRequest = z.infer<typeof ExportsRejectsRequestSchema>

export const ExportsRejectsResponseSchema = ExportSchema

export type ExportsRejectsResponse = z.infer<typeof ExportsRejectsResponseSchema>

export const ExportsWhitelistRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      notify_email: z
        .email()
        .meta({
          description: 'Optional email address to notify when the export job has finished',
          examples: ['admin@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for exporting the rejection allowlist (legacy endpoint)',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  })

export type ExportsWhitelistRequest = z.infer<typeof ExportsWhitelistRequestSchema>

export const ExportsWhitelistResponseSchema = ExportSchema

export type ExportsWhitelistResponse = z.infer<typeof ExportsWhitelistResponseSchema>

export const IPsCancelWarmupRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      ip: z.string().meta({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
    }),
  )
  .meta({
    description: 'Request payload for cancelling the warmup process for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })

export type IPsCancelWarmupRequest = z.infer<typeof IPsCancelWarmupRequestSchema>

export const IPsWarmupStatusSchema = z
  .object({
    warming_up: z
      .boolean()
      .meta({ description: 'Whether the IP is currently in warmup mode', examples: [true] }),
    start_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The start time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-03-01 12:00:01'],
      })
      .exactOptional(),
    end_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The end date and time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-03-31 12:00:01'],
      })
      .exactOptional(),
  })
  .meta({
    description: "Information about an IP's warmup status and schedule",
    examples: [
      { warming_up: true, start_at: '2013-03-01 12:00:01', end_at: '2013-03-31 12:00:01' },
    ],
  })

export type IPsWarmupStatus = z.infer<typeof IPsWarmupStatusSchema>

export const IPSchema = z
  .object({
    ip: z.ipv4().meta({ description: 'The IP address (IPv4)', examples: ['127.0.0.1'] }),
    created_at: z
      .string()
      .meta({
        description:
          'The date and time that the dedicated IP was created as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-01 15:50:21'],
      }),
    pool: z
      .string()
      .meta({
        description: 'The name of the pool that this dedicated IP belongs to',
        examples: ['Main Pool'],
      }),
    domain: z
      .string()
      .meta({
        description: 'The domain name (reverse DNS) of this dedicated IP',
        examples: ['mail1.example.mandrillapp.com'],
      }),
    custom_dns: z
      .object({
        enabled: z
          .boolean()
          .meta({
            description: 'Whether custom DNS has been configured for this IP',
            examples: [true],
          }),
        valid: z
          .boolean()
          .meta({
            description: "Whether the IP's custom DNS is currently valid",
            examples: [true],
          }),
        error: z
          .string()
          .nullable()
          .meta({
            description:
              "If the IP's custom DNS is invalid, this will include details about the error",
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ description: "Information about the IP's custom DNS configuration" }),
    warmup: IPsWarmupStatusSchema.meta({ description: "Information about the IP's warmup status" }),
  })
  .meta({
    description:
      'Information about a dedicated IP address including warmup status and custom DNS configuration',
    examples: [
      {
        ip: '127.0.0.1',
        created_at: '2013-01-01 15:50:21',
        pool: 'Main Pool',
        domain: 'mail1.example.mandrillapp.com',
        custom_dns: { enabled: true, valid: true, error: null },
        warmup: {
          warming_up: true,
          start_at: '2013-03-01 12:00:01',
          end_at: '2013-03-31 12:00:01',
        },
      },
    ],
  })

export type IP = z.infer<typeof IPSchema>

export const IPsCancelWarmupResponseSchema = IPSchema

export type IPsCancelWarmupResponse = z.infer<typeof IPsCancelWarmupResponseSchema>

export const IPsCheckCustomDnsRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      ip: z.string().meta({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
      domain: z
        .hostname()
        .meta({ description: 'The domain name to test', examples: ['example.com'] }),
    }),
  )
  .meta({
    description:
      'Request payload for testing whether a domain name is valid for use as the custom reverse DNS for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
  })

export type IPsCheckCustomDnsRequest = z.infer<typeof IPsCheckCustomDnsRequestSchema>

export const IPsCheckCustomDnsResponseSchema = z
  .object({
    valid: z
      .boolean()
      .meta({
        description:
          'Whether the domain name has a correctly-configured A record pointing to the IP address',
        examples: [true],
      }),
    error: z
      .string()
      .nullable()
      .meta({
        description:
          "If valid is false, this will contain details about why the domain's A record is incorrect",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Validation results for custom DNS domain configuration',
    examples: [{ valid: true, error: null }],
  })

export type IPsCheckCustomDnsResponse = z.infer<typeof IPsCheckCustomDnsResponseSchema>

export const IPsCreatePoolRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      pool: z
        .string()
        .meta({ description: 'The name of a pool to create', examples: ['New Pool'] }),
    }),
  )
  .meta({
    description: 'Request payload for creating a dedicated IP pool',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'New Pool' }],
  })

export type IPsCreatePoolRequest = z.infer<typeof IPsCreatePoolRequestSchema>

export const IPsPoolSchema = z
  .object({
    name: z.string().meta({ description: "This pool's name", examples: ['Main Pool'] }),
    created_at: z
      .string()
      .meta({
        description:
          'The date and time that this pool was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-01 12:15:12'],
      }),
    ips: z.array(IPSchema).meta({ description: 'The dedicated IPs in this pool' }),
  })
  .meta({
    description: 'Information about a dedicated IP pool including all IPs in the pool',
    examples: [
      {
        name: 'Main Pool',
        created_at: '2013-01-01 12:15:12',
        ips: [
          {
            ip: '127.0.0.1',
            created_at: '2013-01-01 15:50:21',
            pool: 'Main Pool',
            domain: 'mail1.example.mandrillapp.com',
            custom_dns: { enabled: true, valid: true, error: null },
            warmup: { warming_up: false, start_at: null, end_at: null },
          },
        ],
      },
    ],
  })

export type IPsPool = z.infer<typeof IPsPoolSchema>

export const IPsCreatePoolResponseSchema = IPsPoolSchema

export type IPsCreatePoolResponse = z.infer<typeof IPsCreatePoolResponseSchema>

export const IPsDeletePoolRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      pool: z
        .string()
        .meta({ description: 'The name of a pool to delete', examples: ['Main Pool'] }),
    }),
  )
  .meta({
    description: 'Request payload for deleting a dedicated IP pool',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }],
  })

export type IPsDeletePoolRequest = z.infer<typeof IPsDeletePoolRequestSchema>

export const IPsDeletePoolResponseSchema = z
  .object({
    pool: z
      .string()
      .meta({ description: 'The name of the pool that was deleted', examples: ['Test Pool'] }),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the pool was successfully deleted', examples: [true] }),
  })
  .meta({
    description: 'Response for dedicated IP pool deletion operation',
    examples: [{ pool: 'Test Pool', deleted: true }],
  })

export type IPsDeletePoolResponse = z.infer<typeof IPsDeletePoolResponseSchema>

export const IPsDeleteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      ip: z
        .string()
        .meta({
          description: 'The dedicated IP to remove from your account',
          examples: ['127.0.0.1'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for deleting a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })

export type IPsDeleteRequest = z.infer<typeof IPsDeleteRequestSchema>

export const IPsDeleteResponseSchema = z
  .object({
    ip: z
      .string()
      .meta({ description: 'The IP address that was deleted', examples: ['127.0.0.1'] }),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the IP was successfully deleted', examples: [true] }),
  })
  .meta({
    description: 'Response for dedicated IP deletion operation',
    examples: [{ ip: '127.0.0.1', deleted: true }],
  })

export type IPsDeleteResponse = z.infer<typeof IPsDeleteResponseSchema>

export const IPsInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      ip: z.string().meta({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
    }),
  )
  .meta({
    description: 'Request payload for retrieving information about a single dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })

export type IPsInfoRequest = z.infer<typeof IPsInfoRequestSchema>

export const IPsInfoResponseSchema = IPSchema

export type IPsInfoResponse = z.infer<typeof IPsInfoResponseSchema>

export const IPsListPoolsRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing dedicated IP pools',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type IPsListPoolsRequest = z.infer<typeof IPsListPoolsRequestSchema>

export const IPsListPoolsResponseSchema = z
  .array(IPsPoolSchema)
  .meta({ description: 'Array of dedicated IP pool information' })

export type IPsListPoolsResponse = z.infer<typeof IPsListPoolsResponseSchema>

export const IPsListRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing dedicated IPs',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type IPsListRequest = z.infer<typeof IPsListRequestSchema>

export const IPsListResponseSchema = z
  .array(IPSchema)
  .meta({ description: 'Array of dedicated IP information' })

export type IPsListResponse = z.infer<typeof IPsListResponseSchema>

export const IPsPoolInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      pool: z.string().meta({ description: 'A pool name', examples: ['Main Pool'] }),
    }),
  )
  .meta({
    description: 'Request payload for describing a single dedicated IP pool',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }],
  })

export type IPsPoolInfoRequest = z.infer<typeof IPsPoolInfoRequestSchema>

export const IPsPoolInfoResponseSchema = IPsPoolSchema

export type IPsPoolInfoResponse = z.infer<typeof IPsPoolInfoResponseSchema>

export const IPsProvisionRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      warmup: z
        .boolean()
        .meta({ description: 'Whether to enable warmup mode for the IP', examples: [false] })
        .exactOptional(),
      pool: z
        .string()
        .nullable()
        .meta({
          description:
            "The ID of the pool to add the dedicated IP to, or null to use your account's default pool",
          examples: ['Main Pool'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for provisioning an additional dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', warmup: false, pool: 'Main Pool' }],
  })

export type IPsProvisionRequest = z.infer<typeof IPsProvisionRequestSchema>

export const IPsProvisionResponseSchema = z
  .object({
    requested_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)?$/)
      .meta({
        description:
          'The date and time that the request was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS[.fraction] format',
        examples: ['2013-01-01 01:52:21.123456'],
      }),
  })
  .meta({
    description: 'Response for dedicated IP provisioning request',
    examples: [{ requested_at: '2013-01-01 01:52:21.123456' }],
  })

export type IPsProvisionResponse = z.infer<typeof IPsProvisionResponseSchema>

export const IPsSetCustomDnsRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      ip: z.string().meta({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
      domain: z
        .hostname()
        .meta({
          description: "A domain name to set as the dedicated IP's custom DNS name",
          examples: ['example.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for configuring the custom DNS name for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
  })

export type IPsSetCustomDnsRequest = z.infer<typeof IPsSetCustomDnsRequestSchema>

export const IPsSetCustomDnsResponseSchema = IPSchema

export type IPsSetCustomDnsResponse = z.infer<typeof IPsSetCustomDnsResponseSchema>

export const IPsSetPoolRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      ip: z.string().meta({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
      pool: z
        .string()
        .meta({
          description: 'The name of the new pool to add the dedicated IP to',
          examples: ['Main Pool'],
        }),
      create_pool: z
        .boolean()
        .meta({
          description:
            'Whether to create the pool if it does not exist; if false and the pool does not exist, an Unknown_Pool will be thrown',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for moving a dedicated IP to a different pool',
    examples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', pool: 'Main Pool', create_pool: false },
    ],
  })

export type IPsSetPoolRequest = z.infer<typeof IPsSetPoolRequestSchema>

export const IPsSetPoolResponseSchema = IPSchema

export type IPsSetPoolResponse = z.infer<typeof IPsSetPoolResponseSchema>

export const IPsStartWarmupRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      ip: z.string().meta({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
    }),
  )
  .meta({
    description: 'Request payload for beginning the warmup process for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })

export type IPsStartWarmupRequest = z.infer<typeof IPsStartWarmupRequestSchema>

export const IPsStartWarmupResponseSchema = IPSchema

export type IPsStartWarmupResponse = z.infer<typeof IPsStartWarmupResponseSchema>

export const InboundAddDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({
          description: 'A domain name for inbound email delivery',
          examples: ['inbound.example.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for adding an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })

export type InboundAddDomainRequest = z.infer<typeof InboundAddDomainRequestSchema>

export const InboundDomainSchema = z
  .strictObject({
    domain: z
      .string()
      .meta({ description: 'The inbound domain name', examples: ['inbound.example.com'] }),
    created_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
      .meta({
        description:
          'When the domain was added to the account (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
        examples: ['2025-08-29 18:47:58.03116'],
      }),
    valid_mx: z
      .boolean()
      .meta({
        description: 'Whether the MX records are properly configured for inbound delivery',
        examples: [true],
      }),
  })
  .meta({
    description: 'Inbound email domain configuration and status',
    examples: [
      { domain: 'inbound.example.com', created_at: '2025-08-29 18:47:58.03116', valid_mx: true },
    ],
  })

export type InboundDomain = z.infer<typeof InboundDomainSchema>

export const InboundAddDomainResponseSchema = InboundDomainSchema

export type InboundAddDomainResponse = z.infer<typeof InboundAddDomainResponseSchema>

export const InboundAddRouteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({ description: 'An existing inbound domain', examples: ['inbound.example.com'] }),
      pattern: z
        .string()
        .meta({
          description: 'The search pattern that the mailbox name should match',
          examples: ['mailbox-*'],
        }),
      url: z
        .string()
        .meta({
          description: 'The webhook URL where the inbound messages will be published',
          examples: ['https://example.com/webhook-url'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for adding a new mailbox route to an inbound domain',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        domain: 'inbound.example.com',
        pattern: 'mailbox-*',
        url: 'https://example.com/webhook-url',
      },
    ],
  })

export type InboundAddRouteRequest = z.infer<typeof InboundAddRouteRequestSchema>

export const InboundRouteSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the route', examples: ['88.214614'] }),
    pattern: z
      .string()
      .meta({
        description: 'The search pattern that the mailbox name should match',
        examples: ['mailbox-*'],
      }),
    url: z
      .url()
      .meta({
        description: 'The webhook URL where inbound messages will be published',
        examples: ['https://example.com/webhook-url'],
      }),
  })
  .meta({
    description: 'Mailbox routing rule for inbound emails',
    examples: [{ id: '88.214614', pattern: 'mailbox-*', url: 'https://example.com/webhook-url' }],
  })

export type InboundRoute = z.infer<typeof InboundRouteSchema>

export const InboundAddRouteResponseSchema = InboundRouteSchema

export type InboundAddRouteResponse = z.infer<typeof InboundAddRouteResponseSchema>

export const InboundCheckDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({
          description: 'A domain name for inbound email delivery',
          examples: ['inbound.example.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for checking an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })

export type InboundCheckDomainRequest = z.infer<typeof InboundCheckDomainRequestSchema>

export const InboundCheckDomainResponseSchema = InboundDomainSchema

export type InboundCheckDomainResponse = z.infer<typeof InboundCheckDomainResponseSchema>

export const InboundDeleteDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({
          description: 'A domain name for inbound email delivery',
          examples: ['inbound.example.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for deleting an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })

export type InboundDeleteDomainRequest = z.infer<typeof InboundDeleteDomainRequestSchema>

export const InboundDeleteDomainResponseSchema = InboundDomainSchema

export type InboundDeleteDomainResponse = z.infer<typeof InboundDeleteDomainResponseSchema>

export const InboundDeleteRouteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of an existing route',
          examples: ['88.214614'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for deleting an existing inbound mailbox route',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '88.214614' }],
  })

export type InboundDeleteRouteRequest = z.infer<typeof InboundDeleteRouteRequestSchema>

export const InboundDeleteRouteResponseSchema = InboundRouteSchema

export type InboundDeleteRouteResponse = z.infer<typeof InboundDeleteRouteResponseSchema>

export const InboundDomainsRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing inbound domains',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type InboundDomainsRequest = z.infer<typeof InboundDomainsRequestSchema>

export const InboundDomainsResponseSchema = z
  .array(InboundDomainSchema)
  .meta({ description: 'List of inbound domains associated with the account' })

export type InboundDomainsResponse = z.infer<typeof InboundDomainsResponseSchema>

export const InboundRoutesRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({ description: 'The domain to check', examples: ['inbound.example.com'] }),
    }),
  )
  .meta({
    description: 'Request payload for listing mailbox routes for an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })

export type InboundRoutesRequest = z.infer<typeof InboundRoutesRequestSchema>

export const InboundRoutesResponseSchema = z
  .array(InboundRouteSchema)
  .meta({ description: 'List of mailbox routes for an inbound domain' })

export type InboundRoutesResponse = z.infer<typeof InboundRoutesResponseSchema>

export const InboundSendRawRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      raw_message: z
        .string()
        .meta({
          description: 'The full MIME document of an email message',
          examples: [
            'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
          ],
        }),
      to: z
        .array(z.email())
        .nullable()
        .meta({
          description:
            "Optionally define the recipients to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
          examples: [['mailbox-123@inbound.example.com']],
        })
        .exactOptional(),
      mail_from: z
        .email()
        .nullable()
        .meta({
          description: 'The address specified in the MAIL FROM stage of the SMTP conversation',
          examples: ['sender@example.com'],
        })
        .exactOptional(),
      helo: z
        .string()
        .nullable()
        .meta({
          description: 'The hostname provided during HELO',
          examples: ['sender.example.com'],
        })
        .exactOptional(),
      client_address: z
        .string()
        .nullable()
        .meta({ description: "The remote host's IP address", examples: ['192.168.1.100'] })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for sending a raw MIME document to the inbound hook',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        raw_message:
          'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
        to: ['mailbox-123@inbound.example.com'],
        mail_from: 'sender@example.com',
      },
    ],
  })

export type InboundSendRawRequest = z.infer<typeof InboundSendRawRequestSchema>

export const InboundSendRawResponseSchema = z
  .xor([
    z
      .array(
        z.object({
          email: z
            .email()
            .meta({
              description: 'The email address that was processed',
              examples: ['mailbox-123@inbound.example.com'],
            }),
          pattern: z
            .string()
            .meta({
              description: 'The route pattern that matched this email',
              examples: ['mailbox-*'],
            }),
          url: z
            .url()
            .meta({
              description: 'The webhook URL where this message was sent',
              examples: ['https://example.com/webhook-url'],
            }),
        }),
      )
      .meta({
        description: 'Array of processing results showing matched routes',
        examples: [
          [
            {
              email: 'mailbox-123@inbound.example.com',
              pattern: 'mailbox-*',
              url: 'https://example.com/webhook-url',
            },
          ],
        ],
      }),
    z.any().meta({ description: 'Null when no recipients are processed or message is invalid' }),
  ])
  .meta({ description: 'Response from processing raw MIME message' })

export type InboundSendRawResponse = z.infer<typeof InboundSendRawResponseSchema>

export const InboundUpdateRouteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of an existing mailbox route',
          examples: ['88.2144614'],
        }),
      pattern: z
        .string()
        .nullable()
        .meta({
          description:
            'The search pattern that the mailbox name should match (null to leave unchanged)',
          examples: ['*.*'],
        })
        .exactOptional(),
      url: z
        .url()
        .nullable()
        .meta({
          description:
            'The webhook URL where the inbound messages will be published (null to leave unchanged)',
          examples: ['https://example.com/webhook-url'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for updating an existing inbound mailbox route',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: '88.2144614',
        pattern: '*.*',
        url: 'https://example.com/webhook-url',
      },
    ],
  })

export type InboundUpdateRouteRequest = z.infer<typeof InboundUpdateRouteRequestSchema>

export const InboundUpdateRouteResponseSchema = InboundRouteSchema

export type InboundUpdateRouteResponse = z.infer<typeof InboundUpdateRouteResponseSchema>

export const MctemplatesInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      mc_template_id: z.int().meta({ description: 'The Mailchimp template ID', examples: [12345] }),
    }),
  )
  .meta({
    description: 'Request payload for getting Mailchimp Transactional template information',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }],
  })

export type MctemplatesInfoRequest = z.infer<typeof MctemplatesInfoRequestSchema>

export const MctemplatesMcTemplateSchema = z
  .object({
    mc_template_id: z.int().meta({ description: 'Mailchimp template ID', examples: [12345] }),
    mc_template_name: z
      .string()
      .meta({ description: 'Template name', examples: ['Welcome Email'] }),
    labels: z
      .array(z.string())
      .meta({
        description: 'Array of labels (always empty for transactional templates)',
        examples: [[]],
      }),
    code: z
      .string()
      .meta({ description: 'Template HTML (draft version)', examples: ['<div>Welcome!</div>'] }),
    subject: z
      .string()
      .meta({ description: 'Default subject line', examples: ['Welcome to our service'] }),
    from_email: z
      .string()
      .meta({ description: 'Default sending address', examples: ['support@example.com'] }),
    from_name: z.string().meta({ description: 'Default from name', examples: ['Support Team'] }),
    text: z
      .string()
      .meta({
        description: 'Template text (draft version)',
        examples: ['Welcome to our service!'],
      }),
    publish_code: z
      .string()
      .meta({
        description: 'Template HTML (published version)',
        examples: ['<div>Welcome!</div>'],
      }),
    publish_text: z
      .string()
      .meta({
        description: 'Template text (published version)',
        examples: ['Welcome to our service!'],
      }),
    published_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date and time when template was published in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40.26276'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40.26277'],
      }),
    draft_updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40'],
      }),
    is_broken_template: z
      .boolean()
      .meta({ description: 'Whether template has rendering errors', examples: [false] }),
  })
  .meta({
    description:
      'Mailchimp Transactional template information including content, metadata, and settings',
  })

export type MctemplatesMcTemplate = z.infer<typeof MctemplatesMcTemplateSchema>

export const MctemplatesInfoResponseSchema = MctemplatesMcTemplateSchema.meta({
  description: 'Mailchimp Transactional template information',
})

export type MctemplatesInfoResponse = z.infer<typeof MctemplatesInfoResponseSchema>

export const MctemplatesListRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      search_query: z
        .string()
        .nullable()
        .meta({ description: 'Optional search query to filter templates' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for listing Mailchimp Transactional templates',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', search_query: 'welcome' }],
  })

export type MctemplatesListRequest = z.infer<typeof MctemplatesListRequestSchema>

export const MctemplatesListResponseSchema = z
  .array(MctemplatesMcTemplateSchema)
  .meta({ description: 'Array of Mailchimp Transactional templates' })

export type MctemplatesListResponse = z.infer<typeof MctemplatesListResponseSchema>

export const MctemplatesRenderRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      mc_template_id: z.int().meta({ description: 'The Mailchimp template ID', examples: [12345] }),
      mc_template_version: z
        .enum(['published', 'draft'])
        .default('published')
        .meta({
          description: 'The template version to render - "published" or "draft"',
          examples: ['published'],
        })
        .exactOptional(),
      merge_vars: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'Variable name', examples: ['FIRSTNAME'] })
              .exactOptional(),
            content: z
              .string()
              .meta({ description: 'Variable value', examples: ['John'] })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({ description: 'Optional merge variables to inject into the template' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for rendering a Mailchimp Transactional template',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        mc_template_id: 12345,
        mc_template_version: 'published',
        merge_vars: [{ name: 'FIRSTNAME', content: 'John' }],
      },
    ],
  })

export type MctemplatesRenderRequest = z.infer<typeof MctemplatesRenderRequestSchema>

export const MctemplatesRenderResponseSchema = z
  .object({
    html: z
      .string()
      .meta({
        description: 'Rendered HTML with merge variables applied',
        examples: ['<div>Welcome, John!</div>'],
      }),
  })
  .meta({ description: 'Rendered Mailchimp Transactional template with merge variables applied' })

export type MctemplatesRenderResponse = z.infer<typeof MctemplatesRenderResponseSchema>

export const MctemplatesTimeSeriesSchema = z
  .strictObject({
    sent: z.int().meta({ description: 'Number of emails sent during the hour' }),
    hard_bounces: z
      .int()
      .meta({ description: 'Number of emails that hard bounced during the hour' }),
    soft_bounces: z
      .int()
      .meta({ description: 'Number of emails that soft bounced during the hour' }),
    rejects: z.int().meta({ description: 'Number of emails rejected during the hour' }),
    complaints: z.int().meta({ description: 'Number of spam complaints received during the hour' }),
    unsubs: z
      .int()
      .meta({ description: 'Number of unsubscribe requests received during the hour' }),
    opens: z.int().meta({ description: 'Number of emails opened during the hour' }),
    unique_opens: z
      .int()
      .meta({ description: 'Number of unique opens generated by messages sent during the hour' }),
    clicks: z.int().meta({ description: 'Number of tracked URLs clicked during the hour' }),
    unique_clicks: z
      .int()
      .meta({ description: 'Number of unique clicks generated by messages sent during the hour' }),
    time: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 15:00:00'],
      }),
  })
  .meta({
    description:
      'Hourly statistics for a Mailchimp Transactional template in a specific time period',
  })

export type MctemplatesTimeSeries = z.infer<typeof MctemplatesTimeSeriesSchema>

export const MctemplatesTimeSeriesRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      mc_template_id: z.int().meta({ description: 'The Mailchimp template ID', examples: [12345] }),
    }),
  )
  .meta({
    description: 'Request payload for getting Mailchimp Transactional template time series data',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }],
  })

export type MctemplatesTimeSeriesRequest = z.infer<typeof MctemplatesTimeSeriesRequestSchema>

export const MctemplatesTimeSeriesResponseSchema = z
  .array(MctemplatesTimeSeriesSchema)
  .meta({
    description:
      'Array of hourly stats for the last 30 days for a Mailchimp Transactional template',
  })

export type MctemplatesTimeSeriesResponse = z.infer<typeof MctemplatesTimeSeriesResponseSchema>

export const MessagesCancelScheduledRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      id: z
        .string()
        .meta({
          description:
            'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
          examples: ['I_dtFt2ZNPW5QD9-FaDU1A'],
        }),
    }),
  )
  .meta({ description: 'Request body for messages/cancel-scheduled' })

export type MessagesCancelScheduledRequest = z.infer<typeof MessagesCancelScheduledRequestSchema>

export const MessagesScheduledSchema = z
  .object({
    _id: z.string().meta({ description: 'The message unique identifier' }),
    created_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({ description: 'When the message was created', examples: ['2025-08-29 18:47:42'] }),
    send_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'When the message is scheduled to be sent',
        examples: ['2025-09-05 18:47:41'],
      }),
    from_email: z.email().meta({ description: 'The sender email address' }),
    to: z.email().meta({ description: 'The recipient email address' }),
    subject: z.string().meta({ description: 'The message subject' }),
  })
  .meta({ description: 'Information about a scheduled message' })

export type MessagesScheduled = z.infer<typeof MessagesScheduledSchema>

export const MessagesCancelScheduledResponseSchema = MessagesScheduledSchema

export type MessagesCancelScheduledResponse = z.infer<typeof MessagesCancelScheduledResponseSchema>

export const MessagesClickDetailSchema = z
  .object({
    ts: z.int().meta({ description: 'Unix timestamp when the click occurred' }),
    url: z.string().meta({ description: 'The URL that was clicked' }),
    ip: z.string().meta({ description: 'IP address of the clicker' }),
    location: z.string().meta({ description: 'Geographic location of the clicker' }),
    ua: z.string().meta({ description: 'User agent of the clicker' }),
  })
  .meta({ description: 'Details about a message click event' })

export type MessagesClickDetail = z.infer<typeof MessagesClickDetailSchema>

export const MessagesContentRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      id: z
        .string()
        .meta({
          description:
            'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
          examples: ['abc123abc123abc123abc123abc123'],
        }),
    }),
  )
  .meta({ description: 'Request body for messages/content' })

export type MessagesContentRequest = z.infer<typeof MessagesContentRequestSchema>

export const MessagesMessageBaseSchema = z
  .object({
    ts: z.int().meta({ description: 'Unix timestamp when the message was sent' }),
    _id: z.string().meta({ description: "The message's unique id" }),
    tags: z.array(z.string()).meta({ description: 'List of tags associated with the message' }),
  })
  .meta({ description: 'Core message information returned by Mandrill API' })

export type MessagesMessageBase = z.infer<typeof MessagesMessageBaseSchema>

export const MessagesEmailContentSchema = z
  .intersection(
    MessagesMessageBaseSchema,
    z.object({
      from_email: z.email().meta({ description: 'The sender email address' }),
      from_name: z.string().nullable().meta({ description: 'The sender name' }).exactOptional(),
      subject: z.string().meta({ description: 'The message subject' }),
      to: z
        .object({
          email: z.email().meta({ description: 'The recipient email address' }),
          name: z.string().meta({ description: 'The recipient name' }).exactOptional(),
        })
        .meta({ description: 'The recipient information' }),
      headers: z.record(z.string(), z.string()).meta({ description: 'The message headers' }),
      text: z.string().meta({ description: 'The text content of the message' }),
      html: z.string().meta({ description: 'The full HTML content of the message' }),
      attachments: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The attachment filename' }),
            type: z.string().meta({ description: 'The MIME type of the attachment' }),
            content: z.string().meta({ description: 'The attachment content' }),
          }),
        )
        .meta({ description: 'List of attachments' }),
    }),
  )
  .meta({ description: 'The parsed content of a message' })

export type MessagesEmailContent = z.infer<typeof MessagesEmailContentSchema>

export const MessagesSmsContentSchema = z
  .intersection(
    MessagesMessageBaseSchema,
    z.object({
      channel: z
        .literal('sms')
        .meta({ description: 'The channel type for this message', examples: ['sms'] }),
      to: z
        .string()
        .regex(/^\+[1-9]\d{1,14}$/)
        .meta({ description: 'The recipient phone number', examples: ['+10000000000'] }),
      from: z.string().meta({ description: 'The SMS sender identifier', examples: [''] }),
      text: z.string().meta({ description: 'The SMS message text content' }),
      state: z
        .enum(['sent', 'bounced', 'rejected', 'queued', 'scheduled', 'canceled'])
        .meta({ description: 'Sending status of this message', examples: ['canceled'] }),
    }),
  )
  .meta({ description: 'The content of an SMS message' })

export type MessagesSmsContent = z.infer<typeof MessagesSmsContentSchema>

export const MessagesContentResponseSchema = z
  .xor([
    MessagesEmailContentSchema.meta({ description: 'Email message content' }),
    MessagesSmsContentSchema.meta({ description: 'SMS message content' }),
  ])
  .meta({ description: 'The content of the message (email or SMS)' })

export type MessagesContentResponse = z.infer<typeof MessagesContentResponseSchema>

export const MessagesEmailDetailsSchema = z
  .object({
    sender: z
      .email()
      .meta({ description: 'The sender email address', examples: ['user@example.com'] }),
    template: z
      .string()
      .nullable()
      .meta({ description: 'Template used if applicable' })
      .exactOptional(),
    mc_template: z
      .string()
      .nullable()
      .meta({ description: 'Mailchimp template used if applicable' })
      .exactOptional(),
    subject: z.string().meta({ description: 'The message subject' }),
    email: z
      .email()
      .meta({ description: 'The recipient email address', examples: ['user@example.com'] }),
  })
  .meta({ description: 'Details for an email' })

export type MessagesEmailDetails = z.infer<typeof MessagesEmailDetailsSchema>

export const MessagesOpenDetailSchema = z
  .object({
    ts: z.int().meta({ description: 'Unix timestamp when the open occurred' }),
    ip: z.string().meta({ description: 'IP address of the opener' }),
    location: z.string().meta({ description: 'Geographic location of the opener' }),
    ua: z.string().meta({ description: 'User agent of the opener' }),
  })
  .meta({ description: 'Details about a message open event' })

export type MessagesOpenDetail = z.infer<typeof MessagesOpenDetailSchema>

export const MessagesTrackingFieldsSchema = z
  .object({
    opens: z.int().meta({ description: 'Number of times the message has been opened' }),
    clicks: z.int().meta({ description: 'Number of times links in the message have been clicked' }),
    opens_detail: z
      .array(MessagesOpenDetailSchema)
      .meta({ description: 'Details about opens, if captured' }),
    clicks_detail: z
      .array(MessagesClickDetailSchema)
      .meta({ description: 'Details about clicks, if captured' }),
    state: z
      .enum(['sent', 'bounced', 'rejected', 'queued', 'scheduled', 'canceled'])
      .meta({ description: 'Sending status of this message' }),
    metadata: z
      .object({})
      .meta({ description: 'Any custom metadata provided when the message was sent' })
      .exactOptional(),
  })
  .meta({ description: 'Fields for tracking activity of a message' })

export type MessagesTrackingFields = z.infer<typeof MessagesTrackingFieldsSchema>

export const MessagesSmtpEventSchema = z
  .object({
    ts: z.int().meta({ description: 'Unix timestamp when the event occurred' }),
    type: z
      .enum(['sent', 'bounced', 'rejected', 'delivered'])
      .meta({ description: 'The type of SMTP event' }),
    diag: z
      .string()
      .meta({
        description: "The SMTP response from the recipient's server or internal diagnostic",
      }),
    source_ip: z.ipv4().meta({ description: 'The IP address that sent the message' }),
    destination_ip: z
      .string()
      .meta({
        description:
          "The IP address of the recipient's server (empty string for internal processing)",
        examples: ['198.2.132.48'],
      }),
    size: z.int().meta({ description: 'The size of the message in bytes' }),
  })
  .meta({ description: 'Details about an SMTP event' })

export type MessagesSmtpEvent = z.infer<typeof MessagesSmtpEventSchema>

export const MessagesEmailInfoSchema = z
  .intersection(
    z.intersection(
      z.intersection(MessagesMessageBaseSchema, MessagesEmailDetailsSchema),
      MessagesTrackingFieldsSchema,
    ),
    z.object({
      smtp_events: z
        .array(MessagesSmtpEventSchema)
        .meta({ description: 'SMTP events related to the message' }),
      diag: z
        .string()
        .nullable()
        .meta({ description: 'Diagnostic information about why the message was rejected' }),
      subaccount: z
        .string()
        .nullable()
        .meta({ description: 'The subaccount used to send the message' }),
      resends: z.array(z.object({})).meta({ description: 'Array of resend attempts' }),
      reject: z
        .object({
          reason: z.string().meta({ description: 'The reason for rejection' }).exactOptional(),
          last_event_at: z
            .string()
            .meta({ description: 'When the rejection occurred' })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'Rejection details if message was rejected' }),
      bounce_description: z
        .string()
        .meta({
          description:
            'Description of bounce/rejection reason (only present for rejected messages)',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Detailed information about a sent email message' })

export type MessagesEmailInfo = z.infer<typeof MessagesEmailInfoSchema>

export const MessagesInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      id: z
        .string()
        .meta({
          description:
            'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
          examples: ['abc123abc123abc123abc123abc123'],
        }),
    }),
  )
  .meta({ description: 'Request body for messages/info' })

export type MessagesInfoRequest = z.infer<typeof MessagesInfoRequestSchema>

export const MessagesSmsEventSchema = z
  .object({
    ts: z
      .int()
      .meta({ description: 'Unix timestamp when the event occurred', examples: [1757080445] }),
    state: z
      .enum(['sent', 'delivered', 'failed', 'canceled'])
      .meta({ description: 'The state of the SMS event', examples: ['canceled'] }),
    sub_state: z
      .string()
      .nullable()
      .meta({ description: 'Additional state details', examples: ['NOT_SUBSCRIBED'] })
      .exactOptional(),
  })
  .meta({ description: 'Details about an SMS event' })

export type MessagesSmsEvent = z.infer<typeof MessagesSmsEventSchema>

export const MessagesSmsInfoSchema = z
  .intersection(
    z.intersection(MessagesMessageBaseSchema, MessagesTrackingFieldsSchema),
    z.object({
      channel: z
        .literal('sms')
        .meta({ description: 'The channel type for this message', examples: ['sms'] }),
      to: z
        .string()
        .regex(/^\+[1-9]\d{1,14}$/)
        .meta({ description: 'The recipient phone number', examples: ['+10000000000'] }),
      from: z.string().meta({ description: 'The SMS sender identifier', examples: [''] }),
      text: z.string().meta({ description: 'The SMS message text content' }),
      consent: z
        .enum(['onetime', 'recurring', 'recurring-no-confirm'])
        .meta({ description: 'The consent type for this SMS', examples: ['onetime'] }),
      sms_events: z
        .array(MessagesSmsEventSchema)
        .meta({ description: 'SMS events related to the message' }),
      subaccount: z
        .string()
        .nullable()
        .meta({ description: 'The subaccount used to send the message' })
        .exactOptional(),
      reject: z
        .object({
          reason: z.string().meta({ description: 'The reason for rejection' }).exactOptional(),
          last_event_at: z
            .string()
            .meta({ description: 'When the rejection occurred' })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'Rejection details if message was rejected' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Detailed information about a sent SMS message' })

export type MessagesSmsInfo = z.infer<typeof MessagesSmsInfoSchema>

export const MessagesInfoResponseSchema = z
  .xor([
    MessagesEmailInfoSchema.meta({ description: 'Email message information' }),
    MessagesSmsInfoSchema.meta({ description: 'SMS message information' }),
  ])
  .meta({ description: 'Information about the message (email or SMS)' })

export type MessagesInfoResponse = z.infer<typeof MessagesInfoResponseSchema>

export const MessagesListScheduledRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      to: z
        .email()
        .nullable()
        .meta({
          description: 'an optional recipient address to restrict results to',
          examples: ['test.recipient@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/list-scheduled' })

export type MessagesListScheduledRequest = z.infer<typeof MessagesListScheduledRequestSchema>

export const MessagesListScheduledResponseSchema = z
  .array(MessagesScheduledSchema)
  .meta({ description: 'Array of scheduled messages' })

export type MessagesListScheduledResponse = z.infer<typeof MessagesListScheduledResponseSchema>

export const MessagesParseRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      raw_message: z
        .string()
        .meta({
          description: 'the full MIME document of an email message',
          examples: [
            'From: sender@example.com\\nTo: recipient.email@example.com\\nSubject: Some Subject\\n\\nSome content.',
          ],
        }),
    }),
  )
  .meta({ description: 'Request body for messages/parse' })

export type MessagesParseRequest = z.infer<typeof MessagesParseRequestSchema>

export const MessagesParseResponseSchema = z
  .object({
    headers: z.record(z.string(), z.string()).meta({ description: 'The parsed message headers' }),
    text: z.string().meta({ description: 'The text content of the message' }),
    text_flowed: z.boolean().meta({ description: 'Whether the text content uses format=flowed' }),
    attachments: z
      .array(
        z.object({
          name: z.string().meta({ description: 'The attachment filename' }).exactOptional(),
          type: z.string().meta({ description: 'The MIME type of the attachment' }).exactOptional(),
          content: z.string().meta({ description: 'The attachment content' }).exactOptional(),
          binary: z
            .boolean()
            .meta({ description: 'Whether the attachment is binary' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of parsed attachments' }),
    from_email: z.email().meta({ description: 'The sender email address' }),
    from_name: z.string().meta({ description: 'The sender name' }),
    html: z
      .string()
      .nullable()
      .meta({ description: 'The HTML content if present' })
      .exactOptional(),
    to: z
      .array(
        z.object({
          email: z.email().meta({ description: 'The recipient email address' }).exactOptional(),
          name: z.string().nullable().meta({ description: 'The recipient name' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of recipients' })
      .exactOptional(),
    subject: z.string().nullable().meta({ description: 'The message subject' }).exactOptional(),
  })
  .meta({ description: 'The parsed components of a raw MIME message' })

export type MessagesParseResponse = z.infer<typeof MessagesParseResponseSchema>

export const MessagesRequestComponentSchema = z
  .object({
    html: z
      .string()
      .nullable()
      .meta({ description: 'the full HTML content to be sent' })
      .exactOptional(),
    text: z
      .string()
      .nullable()
      .meta({ description: 'optional full text content to be sent' })
      .exactOptional(),
    subject: z
      .string()
      .max(998)
      .nullable()
      .meta({ description: 'the message subject' })
      .exactOptional(),
    from_email: z
      .email()
      .nullable()
      .meta({ description: 'the sender email address', examples: ['message.from@example.com'] })
      .exactOptional(),
    from_name: z
      .string()
      .nullable()
      .meta({ description: 'optional from name to be used', examples: ['Example Name'] })
      .exactOptional(),
    to: z
      .array(
        z.object({
          email: z
            .email()
            .meta({
              description: 'The email address of the recipient',
              examples: ['to.email@example.com'],
            })
            .exactOptional(),
          name: z
            .string()
            .nullable()
            .meta({
              description: 'The optional display name to use for the recipient',
              examples: ['Recipient Name'],
            })
            .exactOptional(),
          type: z
            .enum(['to', 'cc', 'bcc'])
            .nullable()
            .default('to')
            .meta({
              description:
                'the header type to use for the recipient, defaults to "to" if not provided Possible values: "to", "cc", or "bcc".',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'an array of recipient information.' })
      .exactOptional(),
    headers: z
      .object({})
      .meta({
        description: 'optional extra headers to add to the message (most headers are allowed)',
      })
      .exactOptional(),
    important: z
      .boolean()
      .nullable()
      .meta({
        description:
          'whether or not this message is important, and should be delivered ahead of non-important messages',
      })
      .exactOptional(),
    track_opens: z
      .boolean()
      .nullable()
      .meta({ description: 'whether or not to turn on open tracking for the message' })
      .exactOptional(),
    track_clicks: z
      .boolean()
      .nullable()
      .meta({ description: 'whether or not to turn on click tracking for the message' })
      .exactOptional(),
    auto_text: z
      .boolean()
      .nullable()
      .meta({
        description:
          'whether or not to automatically generate a text part for messages that are not given text',
      })
      .exactOptional(),
    auto_html: z
      .boolean()
      .nullable()
      .meta({
        description:
          'whether or not to automatically generate an HTML part for messages that are not given HTML',
      })
      .exactOptional(),
    inline_css: z
      .boolean()
      .nullable()
      .meta({
        description:
          'whether or not to automatically inline all CSS styles provided in the message HTML - only for HTML documents less than 256KB in size',
      })
      .exactOptional(),
    url_strip_qs: z
      .boolean()
      .nullable()
      .meta({
        description:
          'whether or not to strip the query string from URLs when aggregating tracked URL data',
      })
      .exactOptional(),
    preserve_recipients: z
      .boolean()
      .nullable()
      .meta({
        description: 'whether or not to expose all recipients in to "To" header for each email',
      })
      .exactOptional(),
    view_content_link: z
      .boolean()
      .nullable()
      .meta({ description: 'set to false to remove content logging for sensitive emails' })
      .exactOptional(),
    bcc_address: z
      .email()
      .nullable()
      .meta({
        description: "an optional address to receive an exact copy of each recipient's email",
      })
      .exactOptional(),
    tracking_domain: z
      .string()
      .nullable()
      .meta({
        description:
          'a custom domain to use for tracking opens and clicks instead of mandrillapp.com',
      })
      .exactOptional(),
    signing_domain: z
      .string()
      .nullable()
      .meta({
        description:
          'a custom domain to use for SPF/DKIM signing instead of mandrill (for "via" or "on behalf of" in email clients)',
      })
      .exactOptional(),
    return_path_domain: z
      .string()
      .nullable()
      .meta({ description: "a custom domain to use for the messages's return-path" })
      .exactOptional(),
    merge: z
      .boolean()
      .nullable()
      .meta({
        description:
          'whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
      })
      .exactOptional(),
    merge_language: z
      .enum(['mailchimp', 'handlebars'])
      .nullable()
      .default('mailchimp')
      .meta({
        description:
          'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
      })
      .exactOptional(),
    global_merge_vars: z
      .array(MergeVarSchema)
      .meta({
        description:
          'global merge variables to use for all recipients. You can override these per recipient.',
      })
      .exactOptional(),
    merge_vars: z
      .array(
        z.object({
          rcpt: z
            .email()
            .meta({
              description: 'Email address of the recipient',
              examples: ['recipient.email@example.com'],
            })
            .exactOptional(),
          vars: z
            .array(MergeVarSchema)
            .meta({ description: 'Recipient-specific merge variables' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'per-recipient merge variables, which override global merge variables with the same name.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'an array of string to tag the message with. Stats are accumulated using tags, though we only store the first 100 we see, so this should not be unique or change frequently. Tags should be 50 characters or less. Any tags starting with an underscore are reserved for internal use and will cause errors.',
      })
      .exactOptional(),
    subaccount: z
      .string()
      .nullable()
      .meta({
        description:
          'the unique id of a subaccount for this message - must already exist or will fail with an error',
      })
      .exactOptional(),
    google_analytics_domains: z
      .array(z.string())
      .meta({
        description:
          'an array of strings indicating for which any matching URLs will automatically have Google Analytics parameters appended to their query string automatically.',
      })
      .exactOptional(),
    google_analytics_campaign: z
      .xor([z.array(z.string()), z.string()])
      .meta({
        description:
          "optional string indicating the value to set for the utm_campaign tracking parameter. If this isn't provided the email's from address will be used instead.",
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description:
          'metadata an associative array of user metadata. Mandrill will store this metadata and make it available for retrieval. In addition, you can select up to 10 metadata fields to index and make searchable using the Mandrill search api.',
        examples: [{ website: 'www.example.com' }],
      })
      .exactOptional(),
    recipient_metadata: z
      .array(
        z.object({
          rcpt: z
            .string()
            .meta({ examples: ['recipient.email@example.com'] })
            .exactOptional(),
          values: z
            .object({})
            .meta({ examples: [{ user_id: 123456 }] })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Per-recipient metadata that will override the global values specified in the metadata parameter.',
      })
      .exactOptional(),
    attachments: z
      .array(
        z.object({
          type: z
            .string()
            .meta({ description: 'the MIME type of the attachment', examples: ['text/plain'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'the file name of the attachment', examples: ['myfile.txt'] })
            .exactOptional(),
          content: z
            .string()
            .meta({ description: 'the content of the attachment as a base64-encoded string' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'an array of supported attachments to add to the message' })
      .exactOptional(),
    images: z
      .array(
        z.object({
          type: z
            .string()
            .meta({
              description: 'the MIME type of the image - must start with "image/"',
              examples: ['image/png'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'the content ID of the image - used <img src="cid:THIS_VALUE"> to reference the image in your HTML content',
            })
            .exactOptional(),
          content: z
            .string()
            .meta({ description: 'the content of the image as a base64-encoded string' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'an array of embedded images to add to the message' })
      .exactOptional(),
  })
  .meta({ description: 'Mandrill message payload for transactional email' })

export type MessagesRequestComponent = z.infer<typeof MessagesRequestComponentSchema>

export const MessagesRescheduleRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      id: z
        .string()
        .meta({
          description:
            'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
          examples: ['I_dtFt2ZNPW5QD9-FaDU1A'],
        }),
      send_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "the new UTC timestamp when the message should sent. Mandrill can't time travel, so if you specify a time in past the message will be sent immediately",
          examples: ['2020-06-01 08:15:01'],
        }),
    }),
  )
  .meta({ description: 'Request body for messages/reschedule' })

export type MessagesRescheduleRequest = z.infer<typeof MessagesRescheduleRequestSchema>

export const MessagesRescheduleResponseSchema = MessagesScheduledSchema

export type MessagesRescheduleResponse = z.infer<typeof MessagesRescheduleResponseSchema>

export const MessagesSearchRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      query: z
        .string()
        .meta({ description: 'search terms to find matching messages', examples: ['*'] })
        .exactOptional(),
      date_from: z.iso.date().nullable().meta({ description: 'start date' }).exactOptional(),
      date_to: z.iso.date().nullable().meta({ description: 'end date' }).exactOptional(),
      tags: z
        .array(z.string())
        .nullable()
        .meta({ description: 'an array of tag names to narrow the search to' })
        .exactOptional(),
      senders: z
        .array(z.email())
        .nullable()
        .meta({ description: 'an array of sender addresses to narrow the search to' })
        .exactOptional(),
      api_keys: z
        .array(z.string())
        .nullable()
        .meta({ description: 'an array of API keys to narrow the search to' })
        .exactOptional(),
      limit: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'the maximum number of results to return, defaults to 100, upper limit of 1000',
          examples: [100],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/search' })

export type MessagesSearchRequest = z.infer<typeof MessagesSearchRequestSchema>

export const MessagesSearchResponseSchema = z
  .array(
    z.xor([
      MessagesEmailInfoSchema.meta({ description: 'Email message search result' }),
      MessagesSmsInfoSchema.meta({ description: 'SMS message search result' }),
    ]),
  )
  .meta({
    description:
      'Array of messages matching the search query (can include both email and SMS messages)',
  })

export type MessagesSearchResponse = z.infer<typeof MessagesSearchResponseSchema>

export const MessagesSearchTimeSeriesSchema = z
  .object({
    time: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'The hour that the statistic occurred',
        examples: ['2025-08-29 18:00:00'],
      }),
    sent: z.int().meta({ description: 'The number of emails sent during the time period' }),
    opens: z.int().meta({ description: 'The number of emails opened during the time period' }),
    clicks: z.int().meta({ description: 'The number of clicks during the time period' }),
    hard_bounces: z
      .int()
      .meta({ description: 'The number of hard bounces during the time period' }),
    soft_bounces: z
      .int()
      .meta({ description: 'The number of soft bounces during the time period' }),
    rejects: z.int().meta({ description: 'The number of emails rejected during the time period' }),
    complaints: z
      .int()
      .meta({ description: 'The number of spam complaints during the time period' }),
    unsubs: z.int().meta({ description: 'The number of unsubscribes during the time period' }),
    unique_opens: z
      .int()
      .meta({ description: 'The number of unique opens during the time period' }),
    unique_clicks: z
      .int()
      .meta({ description: 'The number of unique clicks during the time period' }),
  })
  .meta({ description: 'Time series data point for message search results' })

export type MessagesSearchTimeSeries = z.infer<typeof MessagesSearchTimeSeriesSchema>

export const MessagesSearchTimeSeriesRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      query: z
        .string()
        .meta({
          description: 'the search terms to find matching messages for',
          examples: ['email:gmail.com'],
        })
        .exactOptional(),
      date_from: z.iso
        .date()
        .nullable()
        .meta({ description: 'start date', examples: ['2013-01-01'] })
        .exactOptional(),
      date_to: z.iso
        .date()
        .nullable()
        .meta({ description: 'end date', examples: ['2013-01-02'] })
        .exactOptional(),
      tags: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            'an array of tag names to narrow the search to, will return messages that contain ANY of the tags',
          examples: [['password-reset', 'welcome']],
        })
        .exactOptional(),
      senders: z
        .array(z.email())
        .nullable()
        .meta({
          description:
            'an array of sender addresses to narrow the search to, will return messages sent by ANY of the senders',
          examples: [['sender@example.com']],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/search-time-series' })

export type MessagesSearchTimeSeriesRequest = z.infer<typeof MessagesSearchTimeSeriesRequestSchema>

export const MessagesSearchTimeSeriesResponseSchema = z
  .array(MessagesSearchTimeSeriesSchema)
  .meta({ description: 'Array of hourly message stats matching the search query' })

export type MessagesSearchTimeSeriesResponse = z.infer<
  typeof MessagesSearchTimeSeriesResponseSchema
>

export const MessagesSendMcTemplateRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      mc_template_id: z
        .int()
        .meta({
          description: "the Mailchimp Transactional template ID from the user's account",
          examples: [12345],
        }),
      mc_template_version: z
        .enum(['draft', 'published'])
        .meta({
          description:
            'which version of the template to use - "draft" for draft content or "published" for published content. Defaults to "published". Note: requesting "published" when the template has not been published will return a 404 error.',
          examples: ['published'],
        })
        .exactOptional(),
      message: MessagesRequestComponentSchema.meta({
        description: 'the other information on the message to send - same as /messages/send',
      }),
      async: z
        .boolean()
        .nullable()
        .meta({
          description:
            'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
        })
        .exactOptional(),
      ip_pool: z
        .string()
        .meta({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        })
        .exactOptional(),
      send_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/send-mc-template' })

export type MessagesSendMcTemplateRequest = z.infer<typeof MessagesSendMcTemplateRequestSchema>

export const MessagesSendResultSchema = z
  .object({
    email: z
      .email()
      .meta({
        description: 'The email address of the recipient',
        examples: ['recipient.email@example.com'],
      }),
    status: z
      .enum(['sent', 'queued', 'scheduled', 'rejected', 'invalid'])
      .meta({ description: 'The sending status of the recipient' }),
    reject_reason: z
      .enum([
        'hard-bounce',
        'soft-bounce',
        'spam',
        'unsub',
        'custom',
        'invalid-sender',
        'invalid',
        'test-mode-limit',
        'unsigned',
        'rule',
      ])
      .nullable()
      .meta({
        description: 'The reason for the rejection if the recipient status is rejected',
        examples: [null],
      })
      .exactOptional(),
    queued_reason: z
      .enum([
        'attachments',
        'multiple-recipients',
        'free-trial-sends-exhausted',
        'hourly-quota-exhausted',
        'monthly-limit-reached',
        'sending-paused',
        'sending-suspended',
        'account-suspended',
        'sending-backlogged',
      ])
      .nullable()
      .meta({
        description: 'The reason for the queuing if the recipient status is queued',
        examples: [null],
      })
      .exactOptional(),
    _id: z.string().meta({ description: "The message's unique id" }),
  })
  .meta({ description: 'The sending results for a single recipient' })

export type MessagesSendResult = z.infer<typeof MessagesSendResultSchema>

export const MessagesSendResponseSchema = z
  .array(MessagesSendResultSchema)
  .meta({ description: 'Array of send results, one per recipient' })

export type MessagesSendResponse = z.infer<typeof MessagesSendResponseSchema>

export const MessagesSendMcTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendMcTemplateResponse = z.infer<typeof MessagesSendMcTemplateResponseSchema>

export const MessagesSendRawRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      raw_message: z.string().meta({ description: 'the full MIME document of an email message' }),
      from_email: z
        .email()
        .nullable()
        .meta({
          description:
            "optionally define the sender address - otherwise we'll use the address found in the provided headers",
        })
        .exactOptional(),
      from_name: z
        .string()
        .nullable()
        .meta({ description: 'optionally define the sender alias' })
        .exactOptional(),
      to: z
        .array(z.email())
        .meta({
          description:
            "optionally define the recipient to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
          examples: [['recipient.email@example.com']],
        })
        .exactOptional(),
      async: z
        .boolean()
        .nullable()
        .meta({
          description:
            'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
        })
        .exactOptional(),
      ip_pool: z
        .string()
        .meta({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        })
        .exactOptional(),
      send_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        })
        .exactOptional(),
      return_path_domain: z
        .string()
        .nullable()
        .meta({
          description: "a custom domain to use for the messages' return-path",
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/send-raw' })

export type MessagesSendRawRequest = z.infer<typeof MessagesSendRawRequestSchema>

export const MessagesSendRawResponseSchema = MessagesSendResponseSchema

export type MessagesSendRawResponse = z.infer<typeof MessagesSendRawResponseSchema>

export const MessagesSendRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      message: MessagesRequestComponentSchema.meta({
        description: 'the information on the message to send',
      }),
      async: z
        .boolean()
        .nullable()
        .meta({
          description:
            'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
        })
        .exactOptional(),
      ip_pool: z
        .string()
        .meta({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        })
        .exactOptional(),
      send_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/send' })

export type MessagesSendRequest = z.infer<typeof MessagesSendRequestSchema>

export const MessagesSendSmsRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      message: z.object({
        sms: z.object({
          text: z
            .string()
            .meta({
              description: 'The SMS message content to be sent.',
              examples: ['Hello from Mandrill SMS!'],
            }),
          to: z
            .array(z.string().regex(/^\+[1-9]\d{1,14}$/))
            .meta({
              description: 'The phone numbers to send the SMS to.',
              examples: [['+10000000000', '+10000000001']],
            }),
          from: z
            .string()
            .meta({
              description: 'The phone number to send the SMS from.',
              examples: ['+10000000000'],
            }),
          consent: z
            .enum(['onetime', 'recurring', 'recurring-no-confirm'])
            .meta({ description: 'The consent type for this SMS', examples: ['onetime'] }),
          track_clicks: z
            .boolean()
            .meta({ description: 'whether or not to turn on click tracking for the message' })
            .exactOptional(),
        }),
        merge: z
          .boolean()
          .meta({
            description:
              'Whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
          })
          .exactOptional(),
        merge_language: z
          .string()
          .meta({
            description:
              'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
          })
          .exactOptional(),
        global_merge_vars: z
          .array(MergeVarSchema)
          .meta({
            description:
              'global merge variables to use for all recipients. You can override these per recipient.',
          })
          .exactOptional(),
        merge_vars: z
          .array(
            z.object({
              rcpt: z
                .string()
                .regex(/^\+[1-9]\d{1,14}$/)
                .meta({ description: 'Phone number of the recipient', examples: ['+11234567890'] })
                .exactOptional(),
              vars: z
                .array(MergeVarSchema)
                .meta({ description: 'Recipient-specific merge variables' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'per-recipient merge variables, which override global merge variables with the same name.',
          })
          .exactOptional(),
      }),
      async: z
        .boolean()
        .nullable()
        .meta({
          description:
            'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send-sms will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/send-sms' })

export type MessagesSendSmsRequest = z.infer<typeof MessagesSendSmsRequestSchema>

export const MessagesSmsMessageSchema = z
  .object({
    to: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({ description: 'The phone number of the recipient', examples: ['+10000000000'] }),
    from: z
      .string()
      .meta({ description: 'The phone number of the sender', examples: ['+10000000000'] }),
    status: z
      .enum(['sent', 'queued', 'scheduled', 'rejected', 'invalid'])
      .meta({ description: 'The sending status of the recipient', examples: ['sent'] }),
    reject_reason: z
      .enum([
        'hard-bounce',
        'soft-bounce',
        'spam',
        'unsub',
        'custom',
        'invalid-sender',
        'invalid',
        'test-mode-limit',
        'unsigned',
        'rule',
      ])
      .nullable()
      .meta({
        description: 'The reason for the rejection if the recipient status is rejected',
        examples: [null],
      })
      .exactOptional(),
    queue_reason: z
      .enum(['async requested by user', 'multiple recipients'])
      .nullable()
      .meta({
        description: 'The reason for the queuing if the recipient status is queued',
        examples: [null],
      })
      .exactOptional(),
    _id: z
      .string()
      .meta({
        description: "The message's unique id",
        examples: ['d451905551f64e279440e833d25b7ff0'],
      }),
  })
  .meta({ description: 'The sending results for a single SMS recipient' })

export type MessagesSmsMessage = z.infer<typeof MessagesSmsMessageSchema>

export const MessagesSendSmsResponseSchema = z
  .array(MessagesSmsMessageSchema)
  .meta({ description: 'Array of SMS send results, one per recipient' })

export type MessagesSendSmsResponse = z.infer<typeof MessagesSendSmsResponseSchema>

export const MessagesSendTemplateRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      template_name: z
        .string()
        .meta({
          description:
            "the immutable slug of a template that exists in the user's account. Make sure you don't use the template name as this one might change.",
        }),
      template_content: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'the name of the mc:edit editable region to inject into' })
              .exactOptional(),
            content: z.string().meta({ description: 'the content to inject' }).exactOptional(),
          }),
        )
        .meta({
          description:
            'an array of template content to send. Each item in the array should be a struct with two keys - name: the name of the content block to set the content for, and content: the actual content to put into the block',
        }),
      message: MessagesRequestComponentSchema.meta({
        description:
          'the other information on the message to send - same as /messages/send, but without the html content',
      }),
      async: z
        .boolean()
        .nullable()
        .meta({
          description:
            'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
        })
        .exactOptional(),
      ip_pool: z
        .string()
        .meta({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        })
        .exactOptional(),
      send_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Request body for messages/send-template' })

export type MessagesSendTemplateRequest = z.infer<typeof MessagesSendTemplateRequestSchema>

export const MessagesSendTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendTemplateResponse = z.infer<typeof MessagesSendTemplateResponseSchema>

export const MetadataAddRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .max(64)
        .meta({
          description: 'A unique identifier for the metadata field',
          examples: ['group_id'],
        }),
      view_template: z
        .string()
        .max(1024)
        .nullable()
        .meta({
          description:
            'Optional Mustache template to control how the metadata is rendered in your activity log',
          examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for adding a custom metadata field',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'group_id',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  })

export type MetadataAddRequest = z.infer<typeof MetadataAddRequestSchema>

export const MetadataResponseDataSchema = z
  .strictObject({
    name: z
      .string()
      .max(64)
      .meta({ description: 'Unique identifier for the metadata field', examples: ['group_id'] }),
    state: z
      .enum(['active', 'delete', 'index', 'failed'])
      .meta({ description: 'Current state of the metadata field', examples: ['active'] }),
    view_template: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description: 'Mustache template to control how the metadata is rendered in activity logs',
        examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response data for metadata field operations',
    examples: [
      {
        name: 'group_id',
        state: 'active',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  })

export type MetadataResponseData = z.infer<typeof MetadataResponseDataSchema>

export const MetadataAddResponseSchema = MetadataResponseDataSchema

export type MetadataAddResponse = z.infer<typeof MetadataAddResponseSchema>

export const MetadataDeleteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .max(64)
        .meta({
          description: 'The unique identifier of the metadata field to delete',
          examples: ['group_id'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for deleting a custom metadata field',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'group_id' }],
  })

export type MetadataDeleteRequest = z.infer<typeof MetadataDeleteRequestSchema>

export const MetadataDeleteResponseSchema = MetadataResponseDataSchema

export type MetadataDeleteResponse = z.infer<typeof MetadataDeleteResponseSchema>

export const MetadataListRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing custom metadata fields',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type MetadataListRequest = z.infer<typeof MetadataListRequestSchema>

export const MetadataListResponseSchema = z
  .array(MetadataResponseDataSchema)
  .meta({ description: 'List of custom metadata fields for the account' })

export type MetadataListResponse = z.infer<typeof MetadataListResponseSchema>

export const MetadataSchema = MetadataResponseDataSchema

export type Metadata = z.infer<typeof MetadataSchema>

export const MetadataUpdateRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .max(64)
        .meta({
          description: 'The unique identifier of the metadata field to update',
          examples: ['group_id'],
        }),
      view_template: z
        .string()
        .max(1024)
        .meta({
          description:
            'Mustache template to control how the metadata is rendered in your activity log',
          examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for updating a custom metadata field',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'group_id',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  })

export type MetadataUpdateRequest = z.infer<typeof MetadataUpdateRequestSchema>

export const MetadataUpdateResponseSchema = MetadataResponseDataSchema

export type MetadataUpdateResponse = z.infer<typeof MetadataUpdateResponseSchema>

export const RejectsAddRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      email: z
        .email()
        .meta({ description: 'An email address to block', examples: ['user@example.com'] }),
      comment: z
        .string()
        .meta({
          description: 'An optional comment describing the rejection',
          examples: ['Manually blocked due to spam complaints'],
        })
        .exactOptional(),
      subaccount: z
        .string()
        .max(255)
        .meta({
          description:
            'An optional unique identifier for the subaccount to limit the blacklist entry',
          examples: ['cust-123'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for adding an email to the rejection blacklist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        comment: 'Manually blocked due to spam complaints',
        subaccount: 'cust-123',
      },
    ],
  })

export type RejectsAddRequest = z.infer<typeof RejectsAddRequestSchema>

export const RejectsAddResponseSchema = z
  .strictObject({
    email: z
      .email()
      .meta({ description: 'The email address you provided', examples: ['user@example.com'] }),
    added: z.boolean().meta({ description: 'Whether the operation succeeded', examples: [true] }),
  })
  .meta({
    description: 'Response for adding an email to the rejection blacklist',
    examples: [{ email: 'user@example.com', added: true }],
  })

export type RejectsAddResponse = z.infer<typeof RejectsAddResponseSchema>

export const RejectsAddSmsRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      phone: z
        .string()
        .meta({
          description: 'A phone number to block in E.164 format',
          examples: ['+12025551234'],
        }),
      comment: z
        .string()
        .meta({
          description: 'An optional comment describing the rejection',
          examples: ['Manually blocked due to spam'],
        })
        .exactOptional(),
      subaccount: z
        .string()
        .max(255)
        .meta({
          description:
            'An optional unique identifier for the subaccount to limit the denylist entry',
          examples: ['cust-123'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for adding a phone number to the SMS rejection denylist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        phone: '+12025551234',
        comment: 'Manually blocked due to spam',
        subaccount: 'cust-123',
      },
    ],
  })

export type RejectsAddSmsRequest = z.infer<typeof RejectsAddSmsRequestSchema>

export const RejectsSmsRejectSchema = z
  .strictObject({
    phone: z
      .string()
      .meta({ description: 'The phone number you provided', examples: ['+12025551234'] }),
    added: z.boolean().meta({ description: 'Whether the add operation succeeded' }).exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the delete operation succeeded' })
      .exactOptional(),
    subaccount: z
      .string()
      .nullable()
      .meta({
        description: 'The subaccount denylist that the phone number was affected in, if any',
        examples: ['cust-123'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response for adding or deleting a phone number from the SMS rejection denylist',
    examples: [{ phone: '+12025551234', added: true }],
  })

export type RejectsSmsReject = z.infer<typeof RejectsSmsRejectSchema>

export const RejectsAddSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsAddSmsResponse = z.infer<typeof RejectsAddSmsResponseSchema>

export const RejectsDeleteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      email: z
        .email()
        .meta({
          description: 'An email address to remove from the blacklist',
          examples: ['user@example.com'],
        }),
      subaccount: z
        .string()
        .max(255)
        .meta({
          description:
            'An optional unique identifier for the subaccount to limit the blacklist deletion',
          examples: ['cust-123'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for deleting an email from the rejection blacklist',
    examples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com', subaccount: 'cust-123' },
    ],
  })

export type RejectsDeleteRequest = z.infer<typeof RejectsDeleteRequestSchema>

export const RejectsDeleteResponseSchema = z
  .strictObject({
    email: z
      .email()
      .meta({
        description: 'The email address that was removed from the blacklist',
        examples: ['user@example.com'],
      }),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the address was deleted successfully', examples: [true] }),
    subaccount: z
      .string()
      .meta({
        description: 'The subaccount blacklist that the address was removed from, if any',
        examples: ['cust-123'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response for deleting an email from the rejection blacklist',
    examples: [{ email: 'user@example.com', deleted: true, subaccount: 'cust-123' }],
  })

export type RejectsDeleteResponse = z.infer<typeof RejectsDeleteResponseSchema>

export const RejectsDeleteSmsRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      phone: z
        .string()
        .meta({ description: 'A phone number in E.164 format', examples: ['+12025551234'] }),
      subaccount: z
        .string()
        .max(255)
        .meta({
          description:
            'An optional unique identifier for the subaccount to limit the denylist deletion',
          examples: ['cust-123'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for deleting a phone number from the SMS rejection denylist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', phone: '+12025551234', subaccount: 'cust-123' }],
  })

export type RejectsDeleteSmsRequest = z.infer<typeof RejectsDeleteSmsRequestSchema>

export const RejectsDeleteSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsDeleteSmsResponse = z.infer<typeof RejectsDeleteSmsResponseSchema>

export const RejectsListRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      email: z
        .string()
        .meta({
          description: 'An optional email address to search by',
          examples: ['user@example.com'],
        })
        .exactOptional(),
      include_expired: z
        .boolean()
        .meta({
          description: 'Whether to include rejections that have already expired',
          examples: [false],
        })
        .exactOptional(),
      subaccount: z
        .string()
        .max(255)
        .meta({
          description: 'An optional unique identifier for the subaccount to limit the blacklist',
          examples: ['cust-123'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for retrieving email rejection blacklist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        include_expired: false,
        subaccount: 'cust-123',
      },
    ],
  })

export type RejectsListRequest = z.infer<typeof RejectsListRequestSchema>

export const RejectsListResponseSchema = z
  .array(
    z.strictObject({
      email: z
        .email()
        .meta({ description: 'The email that is blocked', examples: ['user@example.com'] }),
      reason: z
        .enum(['hard-bounce', 'soft-bounce', 'spam', 'unsub', 'custom'])
        .meta({
          description: 'The type of event that caused this rejection',
          examples: ['hard-bounce'],
        }),
      detail: z
        .string()
        .meta({
          description:
            'Extended details about the event, such as the SMTP diagnostic for bounces or the comment for manually-created rejections',
          examples: ['550 5.1.1 User unknown'],
        }),
      created_at: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
        .meta({
          description: 'When the email was added to the blocklist',
          examples: ['2023-01-15 10:30:00'],
        }),
      last_event_at: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
        .meta({
          description:
            'The timestamp of the most recent event that either created or renewed this rejection',
          examples: ['2023-01-15 10:30:00'],
        }),
      expires_at: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
        .meta({
          description: 'When the blocklist entry will expire (this may be in the past)',
          examples: ['2023-02-15 10:30:00'],
        }),
      expired: z
        .boolean()
        .meta({ description: 'Whether the blocklist entry has expired', examples: [false] }),
      sender: z
        .object({
          address: z
            .email()
            .meta({ description: "The sender's email address", examples: ['sender@example.com'] })
            .exactOptional(),
          created_at: z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
            .meta({
              description:
                'The date and time that the sender was first seen by Mandrill as a UTC date string in YYYY-MM-DD HH:MM:SS format',
              examples: ['2023-01-01 00:00:00'],
            })
            .exactOptional(),
          sent: z
            .int()
            .meta({
              description: 'The total number of messages sent by this sender',
              examples: [100],
            })
            .exactOptional(),
          hard_bounces: z
            .int()
            .meta({
              description: 'The total number of hard bounces by messages by this sender',
              examples: [5],
            })
            .exactOptional(),
          soft_bounces: z
            .int()
            .meta({
              description: 'The total number of soft bounces by messages by this sender',
              examples: [2],
            })
            .exactOptional(),
          rejects: z
            .int()
            .meta({
              description: 'The total number of rejected messages by this sender',
              examples: [7],
            })
            .exactOptional(),
          complaints: z
            .int()
            .meta({
              description:
                'The total number of spam complaints received for messages by this sender',
              examples: [1],
            })
            .exactOptional(),
          unsubs: z
            .int()
            .meta({
              description:
                'The total number of unsubscribe requests received for messages by this sender',
              examples: [3],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'The sender that this blocklist entry applies to, or null if none' })
        .exactOptional(),
      subaccount: z
        .string()
        .nullable()
        .meta({
          description: 'The subaccount that this denylist entry applies to, or null if none',
          examples: ['subaccount-123'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Response containing up to 1000 rejection blacklist entries',
    examples: [
      [
        {
          email: 'user1@example.com',
          reason: 'hard-bounce',
          detail: '550 5.1.1 User unknown',
          created_at: '2023-01-15 10:30:00',
          last_event_at: '2023-01-15 10:30:00',
          expires_at: '2023-02-15 10:30:00',
          expired: false,
          sender: null,
          subaccount: null,
        },
        {
          email: 'user2@example.com',
          reason: 'spam',
          detail: 'Manually blocked due to spam complaints',
          created_at: '2023-01-10 14:20:00',
          last_event_at: '2023-01-10 14:20:00',
          expires_at: '2023-02-10 14:20:00',
          expired: false,
          sender: {
            address: 'sender@example.com',
            created_at: '2023-01-01 00:00:00',
            sent: 100,
            hard_bounces: 5,
            soft_bounces: 2,
            rejects: 7,
            complaints: 1,
            unsubs: 3,
          },
          subaccount: 'subaccount-123',
        },
      ],
    ],
  })

export type RejectsListResponse = z.infer<typeof RejectsListResponseSchema>

export const RejectsListSmsRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      phone: z
        .string()
        .meta({
          description: 'An optional phone number to search by in E.164 format',
          examples: ['+12025551234'],
        })
        .exactOptional(),
      include_expired: z
        .boolean()
        .meta({
          description: 'Whether to include rejections that have already expired',
          examples: [false],
        })
        .exactOptional(),
      subaccount: z
        .string()
        .max(255)
        .meta({
          description: 'An optional unique identifier for the subaccount to limit the denylist',
          examples: ['cust-123'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for retrieving the SMS rejection denylist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        phone: '+12025551234',
        include_expired: false,
        subaccount: 'cust-123',
      },
    ],
  })

export type RejectsListSmsRequest = z.infer<typeof RejectsListSmsRequestSchema>

export const RejectsListSmsResponseSchema = z
  .array(
    z.strictObject({
      phone: z
        .string()
        .meta({ description: 'The phone number on the denylist', examples: ['+12025551234'] }),
      created_at: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
        .meta({
          description: 'The date and time that the entry was created',
          examples: ['2023-01-15 10:30:00'],
        }),
      expires_at: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
        .nullable()
        .meta({
          description: 'The date and time that the entry expires',
          examples: ['2023-02-15 10:30:00'],
        })
        .exactOptional(),
      expired: z
        .boolean()
        .meta({ description: 'Whether the entry has expired', examples: [false] }),
      subaccount: z
        .string()
        .nullable()
        .meta({ description: 'The subaccount that the entry belongs to', examples: ['cust-123'] })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Response containing up to 1000 SMS rejection denylist entries',
    examples: [
      [
        {
          phone: '+12025551234',
          created_at: '2023-01-15 10:30:00',
          expires_at: null,
          expired: false,
          subaccount: null,
        },
      ],
    ],
  })

export type RejectsListSmsResponse = z.infer<typeof RejectsListSmsResponseSchema>

export const SendersAddDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      domain: z
        .hostname()
        .max(255)
        .meta({ examples: ['example.com'] }),
    }),
  )
  .meta({ description: 'Request body for adding a sender domain.' })

export type SendersAddDomainRequest = z.infer<typeof SendersAddDomainRequestSchema>

export const VerificationDetailSchema = z
  .object({
    valid: z.boolean().meta({ description: 'Whether this verification is valid.' }).exactOptional(),
    valid_after: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that this verification was last tested.' })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'An error message indicating why the verification failed.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the verification status of a domain.' })

export type VerificationDetail = z.infer<typeof VerificationDetailSchema>

export const DmarcDetailSchema = z
  .object({
    valid: z.boolean().meta({ description: 'Whether this verification is valid.' }).exactOptional(),
    error: z
      .string()
      .meta({ description: 'An error message indicating why the verification failed.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the DMARC status of a domain.' })

export type DmarcDetail = z.infer<typeof DmarcDetailSchema>

export const SendersSenderDomainSchema = z
  .object({
    domain: z
      .hostname()
      .meta({ examples: ['example.com'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the sending domain was first seen.' })
      .exactOptional(),
    last_tested_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the sending domain was last tested.' })
      .exactOptional(),
    spf: VerificationDetailSchema.meta({
      description: "Details about the domain's SPF record.",
    }).exactOptional(),
    dkim: VerificationDetailSchema.meta({
      description: "Details about the domain's DKIM record.",
    }).exactOptional(),
    dkim2: VerificationDetailSchema.meta({
      description: "Details about the domain's second DKIM record.",
    }).exactOptional(),
    dmarc: DmarcDetailSchema.meta({
      description: "Details about the domain's DMARC record.",
    }).exactOptional(),
    verified_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the sending domain was verified.' })
      .exactOptional(),
    valid_signing: z
      .boolean()
      .meta({ description: 'Whether this domain can be used to sign messages.' })
      .exactOptional(),
    verify_txt_key: z
      .string()
      .meta({ description: 'The key for the TXT record used to verify the domain.' })
      .exactOptional(),
  })
  .meta({ description: 'A domain used for sending by the account, including verification status.' })

export type SendersSenderDomain = z.infer<typeof SendersSenderDomainSchema>

export const SendersAddDomainResponseSchema = SendersSenderDomainSchema

export type SendersAddDomainResponse = z.infer<typeof SendersAddDomainResponseSchema>

export const SendersCheckDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      domain: z
        .hostname()
        .max(255)
        .meta({ examples: ['example.com'] }),
    }),
  )
  .meta({ description: 'Request body for checking a sender domain.' })

export type SendersCheckDomainRequest = z.infer<typeof SendersCheckDomainRequestSchema>

export const SendersCheckDomainResponseSchema = SendersSenderDomainSchema

export type SendersCheckDomainResponse = z.infer<typeof SendersCheckDomainResponseSchema>

export const SendersDeleteDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.object({
      domain: z
        .hostname()
        .max(255)
        .meta({ description: 'the domain name to delete', examples: ['example.com'] }),
    }),
  )
  .meta({ description: 'Request body for deleting a sender domain.' })

export type SendersDeleteDomainRequest = z.infer<typeof SendersDeleteDomainRequestSchema>

export const SendersDeleteDomainResponseSchema = SendersSenderDomainSchema

export type SendersDeleteDomainResponse = z.infer<typeof SendersDeleteDomainResponseSchema>

export const SendersDomainsRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing sender domains',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type SendersDomainsRequest = z.infer<typeof SendersDomainsRequestSchema>

export const SendersDomainsResponseSchema = z
  .array(SendersSenderDomainSchema)
  .meta({
    description: 'Array of sender domain information for each sending domain used by the account',
  })

export type SendersDomainsResponse = z.infer<typeof SendersDomainsResponseSchema>

export const SendersHourStatSchema = z
  .object({
    time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UTC hour in YYYY-MM-DD HH:MM:SS', examples: ['2013-01-01 15:30:27'] })
      .exactOptional(),
    sent: z.int().exactOptional(),
    hard_bounces: z.int().exactOptional(),
    soft_bounces: z.int().exactOptional(),
    rejects: z.int().exactOptional(),
    complaints: z.int().exactOptional(),
    opens: z.int().exactOptional(),
    unique_opens: z.int().exactOptional(),
    clicks: z.int().exactOptional(),
    unique_clicks: z.int().exactOptional(),
  })
  .meta({ description: 'Hourly stats row for a sender over the last 30 days.' })

export type SendersHourStat = z.infer<typeof SendersHourStatSchema>

export const SendersInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      address: z
        .email()
        .meta({
          description: 'The email address of the sender',
          examples: ['sender.example@mandrillapp.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for retrieving detailed information about a single sender',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' }],
  })

export type SendersInfoRequest = z.infer<typeof SendersInfoRequestSchema>

export const SendersInfoResponseSchema = z
  .intersection(
    SenderSchema,
    z.object({
      stats: z
        .object({
          today: StatsWindowSchema.exactOptional(),
          last_7_days: StatsWindowSchema.exactOptional(),
          last_30_days: StatsWindowSchema.exactOptional(),
          last_60_days: StatsWindowSchema.exactOptional(),
          last_90_days: StatsWindowSchema.exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Detailed sender info including time-window stats.' })

export type SendersInfoResponse = z.infer<typeof SendersInfoResponseSchema>

export const SendersListRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing senders used by this account',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type SendersListRequest = z.infer<typeof SendersListRequestSchema>

export const SendersListResponseSchema = z
  .array(SenderSchema)
  .meta({ description: 'Array of sender information for each sending address used by the account' })

export type SendersListResponse = z.infer<typeof SendersListResponseSchema>

export const SendersTimeSeriesRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      address: z
        .email()
        .meta({
          description: 'The email address of the sender',
          examples: ['sender.example@mandrillapp.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for retrieving hourly stats for a sender',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' }],
  })

export type SendersTimeSeriesRequest = z.infer<typeof SendersTimeSeriesRequestSchema>

export const SendersTimeSeriesResponseSchema = z
  .array(SendersHourStatSchema)
  .meta({ description: 'Array of hourly stats for a sender over the last 30 days' })

export type SendersTimeSeriesResponse = z.infer<typeof SendersTimeSeriesResponseSchema>

export const SendersVerifyDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({
          description: 'A domain name at which you can receive email',
          examples: ['example.com'],
        }),
      mailbox: z
        .string()
        .meta({
          description: 'A mailbox at the domain where the verification email should be sent',
          examples: ['postmaster'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for sending a verification email to verify ownership of a domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'example.com', mailbox: 'postmaster' }],
  })

export type SendersVerifyDomainRequest = z.infer<typeof SendersVerifyDomainRequestSchema>

export const SendersVerifyDomainResponseSchema = z
  .object({ status: z.enum(['sent', 'already_verified']), domain: z.hostname(), email: z.email() })
  .meta({
    description: 'Result of a sender domain verification email request.',
    examples: [{ status: 'sent', domain: 'example.com', email: 'postmaster@example.com' }],
  })

export type SendersVerifyDomainResponse = z.infer<typeof SendersVerifyDomainResponseSchema>

export const SubaccountsAddRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .max(255)
        .meta({
          description: 'A unique identifier for the subaccount to be used in sending calls',
          examples: ['cust-123'],
        }),
      name: z
        .string()
        .max(1024)
        .nullable()
        .meta({
          description: 'An optional display name to further identify the subaccount',
          examples: ['ABC Widgets, Inc.'],
        })
        .exactOptional(),
      notes: z
        .string()
        .nullable()
        .meta({
          description: 'Optional extra text to associate with the subaccount',
          examples: ['Free plan user, signed up on 2013-01-01 12:00:00'],
        })
        .exactOptional(),
      custom_quota: z
        .int()
        .min(1)
        .nullable()
        .meta({
          description:
            'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for creating a new subaccount',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 'cust-123',
        name: 'ABC Widgets, Inc.',
        notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
        custom_quota: null,
      },
    ],
  })

export type SubaccountsAddRequest = z.infer<typeof SubaccountsAddRequestSchema>

export const SubaccountsSubaccountSchema = z
  .object({
    id: z
      .string()
      .max(255)
      .meta({ description: 'Unique identifier for the subaccount', examples: ['4532345'] }),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'Optional display name for the subaccount',
        examples: ['My Subaccount'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'Date and time the subaccount was created in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:48:02.82578'],
      }),
    first_sent_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .nullable()
      .meta({
        description:
          'Date and time that the subaccount first sent as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: [null],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'paused'])
      .meta({ description: 'Current sending status of the subaccount', examples: ['active'] }),
    reputation: z
      .int()
      .max(100)
      .meta({ description: 'Subaccount reputation on a scale from 0 to 100', examples: [33] }),
    sent_weekly: z
      .int()
      .meta({
        description:
          'Number of emails the subaccount has sent so far this week (weeks start on midnight Monday, UTC)',
        examples: [0],
      }),
    sent_monthly: z
      .int()
      .meta({
        description:
          'Number of emails the subaccount has sent so far this month (months start on midnight of the 1st, UTC)',
        examples: [0],
      }),
    sent_total: z
      .int()
      .meta({
        description: 'Number of emails the subaccount has sent since it was created',
        examples: [0],
      }),
    custom_quota: z
      .int()
      .min(1)
      .meta({
        description:
          'Optional manual hourly quota for the subaccount. Only present when explicitly set during creation/update',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Basic subaccount information returned by most operations (add, update, delete, pause, resume, list)',
  })

export type SubaccountsSubaccount = z.infer<typeof SubaccountsSubaccountSchema>

export const SubaccountsAddResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsAddResponse = z.infer<typeof SubaccountsAddResponseSchema>

export const SubaccountsDeleteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the subaccount to delete',
          examples: ['cust-123'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for deleting a subaccount',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })

export type SubaccountsDeleteRequest = z.infer<typeof SubaccountsDeleteRequestSchema>

export const SubaccountsDeleteResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsDeleteResponse = z.infer<typeof SubaccountsDeleteResponseSchema>

export const SubaccountsInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the subaccount to query',
          examples: ['cust-123'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for subaccount operations requiring only a subaccount ID',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })

export type SubaccountsInfoRequest = z.infer<typeof SubaccountsInfoRequestSchema>

export const SubaccountsInfoResponseSchema = z
  .intersection(
    SubaccountsSubaccountSchema,
    z.object({
      sent_hourly: z
        .int()
        .meta({
          description: 'Number of emails the subaccount has sent in the last hour',
          examples: [0],
        }),
      hourly_quota: z
        .int()
        .meta({
          description: 'Current hourly quota for the subaccount, either manual or reputation-based',
          examples: [250],
        }),
      notes: z
        .string()
        .meta({
          description: 'Optional extra text to associate with the subaccount',
          examples: [''],
        }),
      last_30_days: StatsWindowSchema.meta({
        description: 'Sending statistics for this subaccount in the last 30 days',
      }),
    }),
  )
  .meta({
    description:
      'Complete subaccount information including sending statistics and configuration (returned by info endpoint)',
  })

export type SubaccountsInfoResponse = z.infer<typeof SubaccountsInfoResponseSchema>

export const SubaccountsListRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      q: z
        .string()
        .meta({
          description: "An optional prefix to filter the subaccounts' ids and names",
          examples: ['cust-1'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for listing subaccounts, optionally filtered by a prefix',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', q: 'cust-1' }],
  })

export type SubaccountsListRequest = z.infer<typeof SubaccountsListRequestSchema>

export const SubaccountsListResponseSchema = z
  .array(SubaccountsSubaccountSchema)
  .meta({ description: 'List of subaccounts for the account, up to a maximum of 1,000' })

export type SubaccountsListResponse = z.infer<typeof SubaccountsListResponseSchema>

export const SubaccountsPauseRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the subaccount to pause',
          examples: ['cust-123'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for pausing a subaccount',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })

export type SubaccountsPauseRequest = z.infer<typeof SubaccountsPauseRequestSchema>

export const SubaccountsPauseResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsPauseResponse = z.infer<typeof SubaccountsPauseResponseSchema>

export const SubaccountsResumeRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the subaccount to resume',
          examples: ['cust-123'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for resuming a paused subaccount',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })

export type SubaccountsResumeRequest = z.infer<typeof SubaccountsResumeRequestSchema>

export const SubaccountsResumeResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsResumeResponse = z.infer<typeof SubaccountsResumeResponseSchema>

export const SubaccountsUpdateRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the subaccount to update',
          examples: ['cust-123'],
        }),
      name: z
        .string()
        .max(1024)
        .nullable()
        .meta({
          description: 'An optional display name to further identify the subaccount',
          examples: ['ABC Widgets, Inc.'],
        })
        .exactOptional(),
      notes: z
        .string()
        .nullable()
        .meta({
          description: 'Optional extra text to associate with the subaccount',
          examples: ['Free plan user, signed up on 2013-01-01 12:00:00'],
        })
        .exactOptional(),
      custom_quota: z
        .int()
        .min(1)
        .nullable()
        .meta({
          description:
            'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for updating an existing subaccount',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 'cust-123',
        name: 'ABC Widgets, Inc.',
        notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
        custom_quota: null,
      },
    ],
  })

export type SubaccountsUpdateRequest = z.infer<typeof SubaccountsUpdateRequestSchema>

export const SubaccountsUpdateResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsUpdateResponse = z.infer<typeof SubaccountsUpdateResponseSchema>

export const TagsAllTimeSeriesRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for retrieving time series data for all tags',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type TagsAllTimeSeriesRequest = z.infer<typeof TagsAllTimeSeriesRequestSchema>

export const TagsTagTimeSeriesSchema = z
  .strictObject({
    sent: z.int().meta({ description: 'Number of emails sent during the hour' }),
    hard_bounces: z
      .int()
      .meta({ description: 'Number of emails that hard bounced during the hour' }),
    soft_bounces: z
      .int()
      .meta({ description: 'Number of emails that soft bounced during the hour' }),
    rejects: z.int().meta({ description: 'Number of emails rejected during the hour' }),
    complaints: z.int().meta({ description: 'Number of spam complaints received during the hour' }),
    unsubs: z
      .int()
      .meta({ description: 'Number of unsubscribe requests received during the hour' }),
    opens: z.int().meta({ description: 'Number of emails opened during the hour' }),
    unique_opens: z
      .int()
      .meta({ description: 'Number of unique opens generated by messages sent during the hour' }),
    clicks: z.int().meta({ description: 'Number of tracked URLs clicked during the hour' }),
    unique_clicks: z
      .int()
      .meta({ description: 'Number of unique clicks generated by messages sent during the hour' }),
    time: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .meta({
        description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 15:00:00'],
      }),
  })
  .meta({ description: 'Hourly statistics for a tag in a specific time period' })

export type TagsTagTimeSeries = z.infer<typeof TagsTagTimeSeriesSchema>

export const TagsTimeSeriesWithTagSchema = z
  .intersection(
    z.intersection(
      TagsTagTimeSeriesSchema,
      z.looseObject({}).refine((val) => ['tag'].every((key) => key in val)),
    ),
    z.object({
      tag: z
        .string()
        .meta({ description: 'Tag name for this time series entry', examples: ['test'] })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Hourly statistics for a tag in a specific time period, including the tag name',
  })

export type TagsTimeSeriesWithTag = z.infer<typeof TagsTimeSeriesWithTagSchema>

export const TagsAllTimeSeriesResponseSchema = z
  .array(TagsTimeSeriesWithTagSchema)
  .meta({ description: 'Array of hourly stats across all tags for the last 30 days' })

export type TagsAllTimeSeriesResponse = z.infer<typeof TagsAllTimeSeriesResponseSchema>

export const TagsDeleteRequestSchema = z
  .intersection(
    z.intersection(
      ApiKeySchema,
      z.strictObject({}).refine((val) => ['tag'].every((key) => key in val)),
    ),
    z.object({
      tag: z
        .string()
        .meta({ description: 'An existing tag name', examples: ['example-tag'] })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for deleting a tag',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  })

export type TagsDeleteRequest = z.infer<typeof TagsDeleteRequestSchema>

export const TagsDeleteResponseSchema = z
  .strictObject({
    tag: z
      .string()
      .meta({ description: 'The name of the tag that was deleted', examples: ['example-tag'] }),
    sent: z
      .int()
      .meta({ description: 'Total number of emails sent with this tag before deletion' }),
    hard_bounces: z
      .int()
      .meta({
        description: 'Total number of hard bounces for emails with this tag before deletion',
      }),
    soft_bounces: z
      .int()
      .meta({
        description: 'Total number of soft bounces for emails with this tag before deletion',
      }),
    rejects: z
      .int()
      .meta({ description: 'Total number of rejected emails with this tag before deletion' }),
    complaints: z
      .int()
      .meta({
        description: 'Total number of spam complaints for emails with this tag before deletion',
      }),
    unsubs: z
      .int()
      .meta({
        description:
          'Total number of unsubscribe requests for emails with this tag before deletion',
      }),
    opens: z
      .int()
      .meta({
        description: 'Total number of times emails with this tag were opened before deletion',
      }),
    clicks: z
      .int()
      .meta({
        description: 'Total number of tracked URLs clicked in emails with this tag before deletion',
      }),
    unique_opens: z
      .int()
      .meta({
        description: 'Total number of unique opens for emails with this tag before deletion',
      }),
    unique_clicks: z
      .int()
      .meta({
        description: 'Total number of unique clicks for emails with this tag before deletion',
      }),
    reputation: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Final reputation score of the tag before deletion' }),
  })
  .meta({
    description:
      'Response containing information about a deleted tag including its final statistics',
  })

export type TagsDeleteResponse = z.infer<typeof TagsDeleteResponseSchema>

export const TagsInfoRequestSchema = z
  .intersection(
    z.intersection(
      ApiKeySchema,
      z.strictObject({}).refine((val) => ['tag'].every((key) => key in val)),
    ),
    z.object({
      tag: z
        .string()
        .meta({ description: 'An existing tag name', examples: ['example-tag'] })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for getting tag info',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  })

export type TagsInfoRequest = z.infer<typeof TagsInfoRequestSchema>

export const TagsInfoResponseSchema = z
  .strictObject({
    tag: z.string().meta({ description: 'Tag name', examples: ['test'] }),
    sent: z.int().meta({ description: 'Total number of emails sent with this tag' }),
    hard_bounces: z
      .int()
      .meta({ description: 'Total number of hard bounces for emails with this tag' }),
    soft_bounces: z
      .int()
      .meta({ description: 'Total number of soft bounces for emails with this tag' }),
    rejects: z.int().meta({ description: 'Total number of rejected emails with this tag' }),
    complaints: z
      .int()
      .meta({ description: 'Total number of spam complaints for emails with this tag' }),
    unsubs: z
      .int()
      .meta({ description: 'Total number of unsubscribe requests for emails with this tag' }),
    opens: z
      .int()
      .meta({ description: 'Total number of times emails with this tag have been opened' }),
    clicks: z
      .int()
      .meta({ description: 'Total number of tracked URLs clicked in emails with this tag' }),
    unique_opens: z
      .int()
      .meta({ description: 'Total number of unique opens for emails with this tag' }),
    unique_clicks: z
      .int()
      .meta({ description: 'Total number of unique clicks for emails with this tag' }),
    reputation: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Tag reputation score on scale 0-100' }),
    stats: z
      .object({
        today: StatsWindowSchema,
        last_7_days: StatsWindowSchema,
        last_30_days: StatsWindowSchema,
        last_60_days: StatsWindowSchema,
        last_90_days: StatsWindowSchema,
      })
      .meta({
        description: "Aggregate summary of the tag's sending stats across different time windows",
      }),
  })
  .meta({
    description:
      'Detailed tag information including aggregate statistics across different time windows',
  })

export type TagsInfoResponse = z.infer<typeof TagsInfoResponseSchema>

export const TagsListRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing all user-defined tags',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type TagsListRequest = z.infer<typeof TagsListRequestSchema>

export const TagsTagSchema = z
  .strictObject({
    user_id: z.int().meta({ description: 'User ID associated with this tag' }),
    tag: z.string().meta({ description: 'Tag name', examples: ['test'] }),
    sent: z.int().meta({ description: 'Total number of emails sent with this tag' }),
    hard_bounces: z
      .int()
      .meta({ description: 'Total number of hard bounces for emails with this tag' }),
    soft_bounces: z
      .int()
      .meta({ description: 'Total number of soft bounces for emails with this tag' }),
    rejects: z.int().meta({ description: 'Total number of rejected emails with this tag' }),
    complaints: z
      .int()
      .meta({ description: 'Total number of spam complaints for emails with this tag' }),
    unsubs: z
      .int()
      .meta({ description: 'Total number of unsubscribe requests for emails with this tag' }),
    opens: z
      .int()
      .meta({ description: 'Total number of times emails with this tag have been opened' }),
    clicks: z
      .int()
      .meta({ description: 'Total number of tracked URLs clicked in emails with this tag' }),
    content_reviews: z.int().meta({ description: 'Number of content reviews for this tag' }),
    content_rejections: z.int().meta({ description: 'Number of content rejections for this tag' }),
    reject_resets: z.int().meta({ description: 'Number of reject resets for this tag' }),
    unique_opens: z
      .int()
      .meta({ description: 'Total number of unique opens for emails with this tag' }),
    unique_clicks: z
      .int()
      .meta({ description: 'Total number of unique clicks for emails with this tag' }),
    reputation: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Tag reputation score on scale 0-100' }),
    confidence: z.int().min(0).max(100).meta({ description: 'Confidence score for this tag' }),
  })
  .meta({ description: 'Tag information including sending statistics and reputation metrics' })

export type TagsTag = z.infer<typeof TagsTagSchema>

export const TagsListResponseSchema = z
  .array(TagsTagSchema)
  .meta({ description: 'Array of tags used in the account' })

export type TagsListResponse = z.infer<typeof TagsListResponseSchema>

export const TagsTimeSeriesRequestSchema = z
  .intersection(
    z.intersection(
      ApiKeySchema,
      z.strictObject({}).refine((val) => ['tag'].every((key) => key in val)),
    ),
    z.object({
      tag: z
        .string()
        .meta({ description: 'An existing tag name', examples: ['example-tag'] })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for getting tag time series data',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  })

export type TagsTimeSeriesRequest = z.infer<typeof TagsTimeSeriesRequestSchema>

export const TagsTimeSeriesResponseSchema = z
  .array(TagsTagTimeSeriesSchema)
  .meta({ description: 'Array of hourly stats for the last 30 days for a tag' })

export type TagsTimeSeriesResponse = z.infer<typeof TagsTimeSeriesResponseSchema>

export const TemplatesAddRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .meta({
          description: 'Name for the new template - must be unique',
          examples: ['Example Template'],
        }),
      from_email: z
        .email()
        .nullable()
        .meta({
          description: 'Default sending address for emails sent using this template',
          examples: ['sender@example.com'],
        })
        .exactOptional(),
      from_name: z
        .string()
        .nullable()
        .meta({ description: 'Default from name to be used', examples: ['Example Name'] })
        .exactOptional(),
      subject: z
        .string()
        .nullable()
        .meta({
          description: 'Default subject line to be used',
          examples: ['Welcome to our service'],
        })
        .exactOptional(),
      code: z
        .string()
        .nullable()
        .meta({
          description: 'HTML code for the template with mc:edit attributes for editable elements',
          examples: ['<div>example code</div>'],
        })
        .exactOptional(),
      text: z
        .string()
        .nullable()
        .meta({
          description: 'Default text part to be used when sending with this template',
          examples: ['Example text content'],
        })
        .exactOptional(),
      publish: z
        .boolean()
        .default(true)
        .meta({
          description: 'Set to false to add a draft template without publishing',
          examples: [false],
        })
        .exactOptional(),
      labels: z
        .array(z.string().max(100))
        .max(10)
        .meta({
          description: 'Optional array of up to 10 labels to use for filtering templates',
          examples: [['example-label']],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for adding a new template',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'Example Template',
        from_email: 'sender@example.com',
        from_name: 'Example Name',
        subject: 'Welcome to our service',
        code: '<div>example code</div>',
        text: 'Example text content',
        publish: true,
        labels: ['example-label'],
      },
    ],
  })

export type TemplatesAddRequest = z.infer<typeof TemplatesAddRequestSchema>

export const TemplatesTemplateSchema = z
  .object({
    slug: z
      .string()
      .meta({
        description: 'Immutable unique identifier for the template',
        examples: ['test-template'],
      }),
    name: z
      .string()
      .meta({ description: 'Human-readable name of the template', examples: ['test-template'] }),
    labels: z
      .array(z.string().max(100))
      .max(10)
      .meta({ description: 'Array of labels for filtering templates', examples: [[]] }),
    code: z
      .string()
      .nullable()
      .meta({
        description: 'Draft HTML code for the template with mc:edit attributes',
        examples: ['<p>test</p>'],
      }),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'Draft default subject line', examples: ['test'] }),
    from_email: z
      .email()
      .nullable()
      .meta({ description: 'Draft default sending address', examples: ['test@mailchimp.com'] }),
    from_name: z
      .string()
      .nullable()
      .meta({ description: 'Draft default from name', examples: ['Freddie'] }),
    text: z
      .string()
      .nullable()
      .meta({ description: 'Draft default text part', examples: ['test'] }),
    publish_name: z
      .string()
      .meta({ description: 'Published name of the template', examples: ['test-template'] }),
    publish_code: z
      .string()
      .nullable()
      .meta({ description: 'Published HTML code for the template', examples: ['<p>test</p>'] }),
    publish_subject: z
      .string()
      .nullable()
      .meta({ description: 'Published default subject line', examples: ['test'] }),
    publish_from_email: z
      .email()
      .nullable()
      .meta({ description: 'Published default sending address', examples: ['test@mailchimp.com'] }),
    publish_from_name: z
      .string()
      .nullable()
      .meta({ description: 'Published default from name', examples: ['Freddie'] }),
    publish_text: z
      .string()
      .nullable()
      .meta({ description: 'Published default text part', examples: ['test'] }),
    published_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time when template was last published in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40.26276'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40.26277'],
      }),
    draft_updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40'],
      }),
    is_broken_template: z
      .boolean()
      .meta({
        description: 'Whether the template has broken syntax or references',
        examples: [false],
      }),
  })
  .meta({ description: 'Template information including content, metadata, and settings' })

export type TemplatesTemplate = z.infer<typeof TemplatesTemplateSchema>

export const TemplatesAddResponseSchema = TemplatesTemplateSchema

export type TemplatesAddResponse = z.infer<typeof TemplatesAddResponseSchema>

export const TemplatesDeleteRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .meta({
          description: 'Immutable slug of an existing template',
          examples: ['example-template'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for deleting a template',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'example-template' }],
  })

export type TemplatesDeleteRequest = z.infer<typeof TemplatesDeleteRequestSchema>

export const TemplatesDeleteResponseSchema = TemplatesTemplateSchema

export type TemplatesDeleteResponse = z.infer<typeof TemplatesDeleteResponseSchema>

export const TemplatesInfoRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .meta({
          description: 'Immutable name of an existing template',
          examples: ['Example Template'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for getting template information',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  })

export type TemplatesInfoRequest = z.infer<typeof TemplatesInfoRequestSchema>

export const TemplatesInfoResponseSchema = TemplatesTemplateSchema

export type TemplatesInfoResponse = z.infer<typeof TemplatesInfoResponseSchema>

export const TemplatesListRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      label: z
        .string()
        .nullable()
        .meta({
          description: 'Optional label to filter the templates',
          examples: ['example-label'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for listing templates',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', label: 'example-label' }],
  })

export type TemplatesListRequest = z.infer<typeof TemplatesListRequestSchema>

export const TemplatesListResponseSchema = z
  .array(TemplatesTemplateSchema)
  .meta({ description: 'Array of templates available to the account' })

export type TemplatesListResponse = z.infer<typeof TemplatesListResponseSchema>

export const TemplatesPublishRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .meta({
          description: 'Immutable name of an existing template',
          examples: ['Example Template'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for publishing a template',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  })

export type TemplatesPublishRequest = z.infer<typeof TemplatesPublishRequestSchema>

export const TemplatesPublishResponseSchema = TemplatesTemplateSchema

export type TemplatesPublishResponse = z.infer<typeof TemplatesPublishResponseSchema>

export const TemplateContentSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .meta({
        description: 'Name of the mc:edit editable region to inject into',
        examples: ['editable'],
      })
      .exactOptional(),
    content: z
      .string()
      .nullable()
      .meta({ description: 'Content to inject into the editable region', examples: ['content'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Content injection for template editable regions. Fields are optional to allow empty objects.',
  })

export type TemplateContent = z.infer<typeof TemplateContentSchema>

export const TemplatesRenderRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      template_name: z
        .string()
        .meta({
          description: "Immutable name or slug of a template that exists in the user's account",
          examples: ['example-template'],
        }),
      template_content: z
        .array(TemplateContentSchema)
        .meta({ description: 'Array of template content to render' }),
      merge_vars: z
        .array(MergeVarSchema)
        .nullable()
        .meta({ description: 'Optional merge variables to use for injecting merge field content' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for rendering a template with content and merge variables',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        template_name: 'example-template',
        template_content: [{ name: 'editable', content: 'content' }],
        merge_vars: [{ name: 'merge1', content: 'merge1 content' }],
      },
    ],
  })

export type TemplatesRenderRequest = z.infer<typeof TemplatesRenderRequestSchema>

export const TemplatesRenderResponseSchema = z
  .object({
    html: z
      .string()
      .meta({
        description: 'Rendered HTML as a string with content and merge variables injected',
        examples: ['<div>Rendered template content with merge variables</div>'],
      }),
  })
  .meta({ description: 'Result of rendering a template with content and merge variables' })

export type TemplatesRenderResponse = z.infer<typeof TemplatesRenderResponseSchema>

export const TemplatesTemplateHistorySchema = z
  .object({
    time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-01 15:00:00'],
      }),
    sent: z
      .int()
      .min(0)
      .meta({ description: 'Number of emails sent during the hour', examples: [42] }),
    hard_bounces: z
      .int()
      .min(0)
      .meta({ description: 'Number of emails that hard bounced during the hour', examples: [1] }),
    soft_bounces: z
      .int()
      .min(0)
      .meta({ description: 'Number of emails that soft bounced during the hour', examples: [2] }),
    rejects: z
      .int()
      .min(0)
      .meta({ description: 'Number of emails that were rejected during the hour', examples: [0] }),
    complaints: z
      .int()
      .min(0)
      .meta({ description: 'Number of spam complaints received during the hour', examples: [0] }),
    opens: z
      .int()
      .min(0)
      .meta({ description: 'Number of emails opened during the hour', examples: [15] }),
    unique_opens: z
      .int()
      .min(0)
      .meta({
        description: 'Number of unique opens generated by messages sent during the hour',
        examples: [12],
      }),
    clicks: z
      .int()
      .min(0)
      .meta({ description: 'Number of tracked URLs clicked during the hour', examples: [8] }),
    unique_clicks: z
      .int()
      .min(0)
      .meta({
        description: 'Number of unique clicks generated by messages sent during the hour',
        examples: [5],
      }),
  })
  .meta({ description: 'Hourly statistics for template usage' })

export type TemplatesTemplateHistory = z.infer<typeof TemplatesTemplateHistorySchema>

export const TemplatesTimeSeriesRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .meta({ description: 'Name of an existing template', examples: ['Example Template'] }),
    }),
  )
  .meta({
    description: 'Request payload for getting template time series data',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  })

export type TemplatesTimeSeriesRequest = z.infer<typeof TemplatesTimeSeriesRequestSchema>

export const TemplatesTimeSeriesResponseSchema = z
  .array(TemplatesTemplateHistorySchema)
  .meta({ description: 'Array of hourly stats for the last 30 days for a template' })

export type TemplatesTimeSeriesResponse = z.infer<typeof TemplatesTimeSeriesResponseSchema>

export const TemplatesUpdateRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      name: z
        .string()
        .meta({
          description: 'Immutable name of an existing template',
          examples: ['Example Template'],
        }),
      from_email: z
        .email()
        .nullable()
        .meta({ description: 'New default sending address', examples: ['sender@example.com'] })
        .exactOptional(),
      from_name: z
        .string()
        .nullable()
        .meta({ description: 'New default from name', examples: ['Example Name'] })
        .exactOptional(),
      subject: z
        .string()
        .nullable()
        .meta({ description: 'New default subject line', examples: ['Welcome to our service'] })
        .exactOptional(),
      code: z
        .string()
        .nullable()
        .meta({
          description: 'New code for the template',
          examples: ['<div>new example code</div>'],
        })
        .exactOptional(),
      text: z
        .string()
        .nullable()
        .meta({
          description: 'New default text part to be used',
          examples: ['Example text content'],
        })
        .exactOptional(),
      publish: z
        .boolean()
        .default(true)
        .meta({
          description: 'Set to false to update the draft version without publishing',
          examples: [false],
        })
        .exactOptional(),
      labels: z
        .array(z.string().max(100))
        .max(10)
        .nullable()
        .meta({
          description: 'Optional array of up to 10 labels to use for filtering templates',
          examples: [['example-label']],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for updating an existing template',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'Example Template',
        from_email: 'sender@example.com',
        from_name: 'Example Name',
        subject: 'Welcome to our service',
        code: '<div>new example code</div>',
        text: 'Example text content',
        publish: true,
        labels: ['example-label'],
      },
    ],
  })

export type TemplatesUpdateRequest = z.infer<typeof TemplatesUpdateRequestSchema>

export const TemplatesUpdateResponseSchema = TemplatesTemplateSchema

export type TemplatesUpdateResponse = z.infer<typeof TemplatesUpdateResponseSchema>

export const UrlsAddTrackingDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({
          description: 'A domain name to add for tracking',
          examples: ['track.example.com'],
        }),
    }),
  )
  .meta({
    description: 'Request payload for adding a tracking domain to your account',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  })

export type UrlsAddTrackingDomainRequest = z.infer<typeof UrlsAddTrackingDomainRequestSchema>

export const TrackingDomainSchema = z
  .object({
    domain: z
      .hostname()
      .meta({ description: 'The tracking domain name', examples: ['track.example.com'] }),
    created_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
      .meta({
        description: 'When the domain was added to the account',
        examples: ['2025-08-15 17:01:12.34214'],
      }),
    last_tested_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
      .meta({
        description: 'When the domain was last tested for CNAME configuration',
        examples: ['2025-08-15 17:01:12.39638'],
      }),
    cname: z
      .object({
        valid: z
          .boolean()
          .meta({
            description: 'Whether the CNAME record is properly configured',
            examples: [false],
          }),
        valid_after: z
          .string()
          .nullable()
          .meta({ description: 'When the CNAME will be valid (if applicable)', examples: [null] }),
        error: z
          .string()
          .nullable()
          .meta({
            description: 'An error describing the CNAME record, or null if the record is correct',
          }),
      })
      .meta({ description: 'CNAME record verification status and details' }),
    valid_tracking: z
      .boolean()
      .meta({
        description: 'Whether this domain is ready to be used for tracking',
        examples: [false],
      }),
  })
  .meta({ description: 'Tracking domain configuration and verification status' })

export type TrackingDomain = z.infer<typeof TrackingDomainSchema>

export const UrlsAddTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsAddTrackingDomainResponse = z.infer<typeof UrlsAddTrackingDomainResponseSchema>

export const UrlsCheckTrackingDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({ description: 'An existing tracking domain name', examples: ['track.example.com'] }),
    }),
  )
  .meta({
    description: 'Request payload for checking the CNAME settings for a tracking domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  })

export type UrlsCheckTrackingDomainRequest = z.infer<typeof UrlsCheckTrackingDomainRequestSchema>

export const UrlsCheckTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsCheckTrackingDomainResponse = z.infer<typeof UrlsCheckTrackingDomainResponseSchema>

export const UrlsDeleteTrackingDomainRequestSchema = z
  .intersection(
    ApiKeySchema,
    z.strictObject({
      domain: z
        .hostname()
        .meta({ description: 'An existing tracking domain name', examples: ['track.example.com'] }),
    }),
  )
  .meta({
    description: 'Request payload for deleting a tracking domain from your account',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  })

export type UrlsDeleteTrackingDomainRequest = z.infer<typeof UrlsDeleteTrackingDomainRequestSchema>

export const UrlsDeleteTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsDeleteTrackingDomainResponse = z.infer<
  typeof UrlsDeleteTrackingDomainResponseSchema
>

export const UrlsTrackingDomainsRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing tracking domains',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type UrlsTrackingDomainsRequest = z.infer<typeof UrlsTrackingDomainsRequestSchema>

export const UrlsTrackingDomainsResponseSchema = z
  .array(TrackingDomainSchema)
  .meta({ description: 'Array of tracking domains and their status' })

export type UrlsTrackingDomainsResponse = z.infer<typeof UrlsTrackingDomainsResponseSchema>

export const UsersInfoRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for retrieving user account information',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type UsersInfoRequest = z.infer<typeof UsersInfoRequestSchema>

export const UsersInfoResponseSchema = z
  .object({
    username: z.string().meta({ description: 'Username for SMTP authentication' }),
    created_at: z
      .string()
      .meta({
        description: 'Account creation date in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-01 15:30:27'],
      }),
    public_id: z.string().meta({ description: 'Unique permanent identifier for this user' }),
    reputation: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'User reputation on scale 0-100, 75+ is generally good' }),
    hourly_quota: z
      .int()
      .meta({
        description:
          'Maximum emails delivered per hour. Any emails beyond that will be accepted and queued for later delivery. Users with higher reputations will have higher hourly quotas',
      }),
    backlog: z.int().meta({ description: 'Number of emails queued due to quota limits' }),
    stats: z
      .object({
        today: StatsWindowSchema,
        last_7_days: StatsWindowSchema,
        last_30_days: StatsWindowSchema,
        last_60_days: StatsWindowSchema,
        last_90_days: StatsWindowSchema,
        all_time: StatsWindowSchema,
      })
      .meta({ description: 'Aggregate sending statistics across different time windows' }),
  })
  .meta({ description: 'Authenticated user account information including sending stats' })

export type UsersInfoResponse = z.infer<typeof UsersInfoResponseSchema>

export const UsersPing2RequestSchema = ApiKeySchema.meta({
  description: 'Request payload for validating an API key with a ping (strict JSON parser version)',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type UsersPing2Request = z.infer<typeof UsersPing2RequestSchema>

export const UsersPing2ResponseSchema = z
  .custom<{ PING: 'PONG!' }>(
    (input) =>
      typeof input === 'object' &&
      input !== null &&
      !Array.isArray(input) &&
      Object.keys(input).length === 1 &&
      Object.hasOwn(input, 'PING') &&
      Reflect.get(input, 'PING') === 'PONG!',
  )
  .meta({ description: 'Static JSON payload with PING: PONG!' })

export type UsersPing2Response = z.infer<typeof UsersPing2ResponseSchema>

export const UsersPingRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for validating an API key with a ping',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type UsersPingRequest = z.infer<typeof UsersPingRequestSchema>

export const UsersPingResponseSchema = z
  .literal('PONG!')
  .meta({ description: "The string 'PONG!'" })

export type UsersPingResponse = z.infer<typeof UsersPingResponseSchema>

export const UsersSendersRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for retrieving senders associated with this account',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type UsersSendersRequest = z.infer<typeof UsersSendersRequestSchema>

export const UsersSendersResponseSchema = z
  .array(SenderSchema)
  .meta({ description: 'Array of sender information for each sending address used by the account' })

export type UsersSendersResponse = z.infer<typeof UsersSendersResponseSchema>

export const WebhooksAddRequestSchema = z
  .intersection(
    z.intersection(
      ApiKeySchema,
      z.looseObject({}).refine((val) => ['url'].every((key) => key in val)),
    ),
    z.object({
      url: z.string().meta({ description: 'The URL to POST batches of events' }).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'An optional description of the webhook' })
        .exactOptional(),
      events: z
        .array(z.string())
        .meta({
          description: 'Optional list of event types that will trigger the webhook',
          examples: [
            [
              'send',
              'delivered',
              'hard_bounce',
              'soft_bounce',
              'open',
              'click',
              'spam',
              'unsub',
              'reject',
            ],
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for creating a new webhook.',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        url: 'https://example.com/webhook',
        description: 'My webhook for tracking email events',
        events: [
          'send',
          'delivered',
          'hard_bounce',
          'soft_bounce',
          'open',
          'click',
          'spam',
          'unsub',
          'reject',
        ],
      },
    ],
  })

export type WebhooksAddRequest = z.infer<typeof WebhooksAddRequestSchema>

export const WebhookSchema = z
  .object({
    id: z.int().meta({ description: 'Unique identifier for the webhook' }),
    url: z.url().meta({ description: 'The URL where webhook events will be posted' }),
    auth_key: z
      .string()
      .nullable()
      .meta({
        description: 'The key used for webhook authentication',
        examples: ['gplJ8yWptFTqCoq5S1SHPA'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description of the webhook' })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description: 'Array of event types that will trigger the webhook',
        examples: [
          [
            'send',
            'delivered',
            'deferral',
            'hard_bounce',
            'soft_bounce',
            'open',
            'click',
            'spam',
            'unsub',
            'reject',
            'blacklist',
            'whitelist',
          ],
        ],
      }),
    created_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
      .meta({ description: 'When the webhook was created (UTC YYYY-MM-DD HH:MM:SS.microseconds)' }),
    last_sent_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .nullable()
      .meta({
        description: 'When the last event was sent to this webhook (UTC YYYY-MM-DD HH:MM:SS)',
      })
      .exactOptional(),
    batches_sent: z.int().meta({ description: 'Number of batches sent to this webhook' }),
    events_sent: z.int().meta({ description: 'Total number of events sent to this webhook' }),
    last_error: z
      .string()
      .nullable()
      .meta({ description: 'Last error message received when attempting to call the webhook' })
      .exactOptional(),
  })
  .meta({
    description: 'Webhook configuration for receiving event notifications.',
    examples: [
      {
        id: 12345,
        url: 'https://example.com/webhook',
        description: 'Webhook for tracking email events',
        auth_key: 'gplJ8yWptFTqCoq5S1SHPA',
        events: [
          'send',
          'delivered',
          'deferral',
          'hard_bounce',
          'soft_bounce',
          'open',
          'click',
          'spam',
          'unsub',
          'reject',
          'blacklist',
          'whitelist',
        ],
        created_at: '2013-01-01 15:30:27.123456',
        last_sent_at: '2013-01-01 15:30:49',
        batches_sent: 42,
        events_sent: 1365,
        last_error: null,
      },
    ],
  })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhooksAddResponseSchema = WebhookSchema

export type WebhooksAddResponse = z.infer<typeof WebhooksAddResponseSchema>

export const WebhooksDeleteRequestSchema = z
  .intersection(
    z.intersection(
      ApiKeySchema,
      z.looseObject({}).refine((val) => ['id'].every((key) => key in val)),
    ),
    z.object({
      id: z
        .int()
        .meta({ description: 'The unique identifier of a webhook belonging to this account' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for deleting a webhook.',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }],
  })

export type WebhooksDeleteRequest = z.infer<typeof WebhooksDeleteRequestSchema>

export const WebhooksDeleteResponseSchema = WebhookSchema

export type WebhooksDeleteResponse = z.infer<typeof WebhooksDeleteResponseSchema>

export const WebhooksInfoRequestSchema = z
  .intersection(
    z.intersection(
      ApiKeySchema,
      z.looseObject({}).refine((val) => ['id'].every((key) => key in val)),
    ),
    z.object({
      id: z
        .int()
        .meta({ description: 'The unique identifier of a webhook belonging to this account' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for getting webhook info.',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }],
  })

export type WebhooksInfoRequest = z.infer<typeof WebhooksInfoRequestSchema>

export const WebhooksInfoResponseSchema = WebhookSchema

export type WebhooksInfoResponse = z.infer<typeof WebhooksInfoResponseSchema>

export const WebhooksListRequestSchema = ApiKeySchema.meta({
  description: 'Request payload for listing all webhooks',
  examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
})

export type WebhooksListRequest = z.infer<typeof WebhooksListRequestSchema>

export const WebhooksListResponseSchema = z
  .array(WebhookSchema)
  .meta({ description: 'Array of webhooks configured for the account' })

export type WebhooksListResponse = z.infer<typeof WebhooksListResponseSchema>

export const WebhooksUpdateRequestSchema = z
  .intersection(
    z.intersection(
      ApiKeySchema,
      z.looseObject({}).refine((val) => ['id', 'url'].every((key) => key in val)),
    ),
    z.object({
      id: z
        .int()
        .meta({ description: 'The unique identifier of a webhook belonging to this account' })
        .exactOptional(),
      url: z.string().meta({ description: 'The URL to POST batches of events' }).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'An optional description of the webhook' })
        .exactOptional(),
      events: z
        .array(z.string())
        .meta({
          description: 'Optional list of event types that will trigger the webhook',
          examples: [
            [
              'send',
              'delivered',
              'hard_bounce',
              'soft_bounce',
              'open',
              'click',
              'spam',
              'unsub',
              'reject',
            ],
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Request payload for updating an existing webhook.',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 12345,
        url: 'https://example.com/webhook',
        description: 'Updated webhook description',
        events: [
          'send',
          'delivered',
          'hard_bounce',
          'soft_bounce',
          'open',
          'click',
          'spam',
          'unsub',
          'reject',
        ],
      },
    ],
  })

export type WebhooksUpdateRequest = z.infer<typeof WebhooksUpdateRequestSchema>

export const WebhooksUpdateResponseSchema = WebhookSchema

export type WebhooksUpdateResponse = z.infer<typeof WebhooksUpdateResponseSchema>

export const ExportNotFoundResponse = {
  description: 'Unknown export job',
  content: { 'application/json': { schema: ExportNotFoundErrorSchema } },
}
export const IPInvalidCustomDnsResponse = {
  description: 'Invalid custom DNS configuration',
  content: { 'application/json': { schema: IPInvalidCustomDnsErrorSchema } },
}
export const IPInvalidDeletePoolResponse = {
  description: 'Cannot delete default pool or non-empty pool',
  content: { 'application/json': { schema: IPInvalidDeletePoolErrorSchema } },
}
export const IPInvalidEmptyDefaultPoolResponse = {
  description: 'Cannot leave default pool empty',
  content: { 'application/json': { schema: IPInvalidEmptyDefaultPoolErrorSchema } },
}
export const IPNotFoundResponse = {
  description: 'Unknown dedicated IP',
  content: { 'application/json': { schema: IPNotFoundErrorSchema } },
}
export const IPOrPoolNotFoundResponse = {
  description: 'Unknown IP or pool',
  content: { 'application/json': { schema: IPOrPoolNotFoundErrorSchema } },
}
export const IPPoolNotFoundResponse = {
  description: 'Unknown IP pool',
  content: { 'application/json': { schema: IPPoolNotFoundErrorSchema } },
}
export const InboundDomainNotFoundResponse = {
  description: 'Unknown inbound domain',
  content: { 'application/json': { schema: InboundDomainNotFoundErrorSchema } },
}
export const InboundRouteNotFoundResponse = {
  description: 'Unknown inbound route',
  content: { 'application/json': { schema: InboundRouteNotFoundErrorSchema } },
}
export const UnauthorizedResponse = {
  description: 'Invalid or missing API key.',
  content: { 'application/json': { schema: InvalidKeyErrorSchema } },
}
export const MctemplateInvalidVersionResponse = {
  description: 'Invalid mc_template_version parameter',
  content: { 'application/json': { schema: MctemplateInvalidVersionErrorSchema } },
}
export const MctemplateNotFoundResponse = {
  description: 'Mailchimp template not found',
  content: { 'application/json': { schema: MctemplateNotFoundErrorSchema } },
}
export const MessageNotFoundResponse = {
  description: 'Message not found',
  content: { 'application/json': { schema: MessageNotFoundErrorSchema } },
}
export const MessageServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: MessageServiceUnavailableErrorSchema } },
}
export const MessageSmsSubaccountNotFoundResponse = {
  description: 'Unknown subaccount for SMS message',
  content: { 'application/json': { schema: MessageSmsSubaccountNotFoundErrorSchema } },
}
export const MessageSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: MessageSubaccountNotFoundErrorSchema } },
}
export const MessageTemplateOrSubaccountNotFoundResponse = {
  description: 'Template or subaccount not found',
  content: {
    'application/json': {
      schema: z.xor([
        ErrorSchema.meta({ description: 'Unknown_Template: Template not found' }),
        ErrorSchema.meta({ description: 'Unknown_Subaccount: Subaccount not found' }),
      ]),
    },
  },
}
export const MetadataNotFoundResponse = {
  description: 'Unknown metadata field',
  content: { 'application/json': { schema: MetadataNotFoundErrorSchema } },
}
export const PaymentRequiredResponse = {
  description: 'A paid plan is required to use this feature.',
  content: { 'application/json': { schema: PaymentRequiredErrorSchema } },
}
export const RejectEmailNotFoundResponse = {
  description: 'Email not found in rejection list or unknown subaccount',
  content: { 'application/json': { schema: RejectEmailNotFoundErrorSchema } },
}
export const RejectPhoneNotFoundResponse = {
  description: 'Phone number not found in rejection list or unknown subaccount',
  content: { 'application/json': { schema: RejectPhoneNotFoundErrorSchema } },
}
export const RejectSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: RejectSubaccountNotFoundErrorSchema } },
}
export const RateLimitedResponse = {
  description: 'Request rate limit exceeded. Retry after a brief delay.',
  content: { 'application/json': { schema: RequestLimitExceededErrorSchema } },
}
export const SenderCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified sender domain — please login to confirm deletion',
  content: { 'application/json': { schema: SenderCannotDeleteVerifiedErrorSchema } },
}
export const SenderDomainNotFoundResponse = {
  description: 'Unknown sender domain',
  content: { 'application/json': { schema: SenderDomainNotFoundErrorSchema } },
}
export const SenderNotFoundResponse = {
  description: 'Unknown sender',
  content: { 'application/json': { schema: SenderNotFoundErrorSchema } },
}
export const ServerErrorResponse = {
  description: 'An unexpected internal server error occurred.',
  content: { 'application/json': { schema: ServerErrorSchema } },
}
export const SubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: SubaccountNotFoundErrorSchema } },
}
export const TagInvalidNameResponse = {
  description: 'Invalid tag name',
  content: { 'application/json': { schema: TagInvalidNameErrorSchema } },
}
export const TemplateInvalidDataResponse = {
  description: 'Invalid template data',
  content: { 'application/json': { schema: TemplateInvalidDataErrorSchema } },
}
export const TemplateNotFoundResponse = {
  description: 'Template not found',
  content: { 'application/json': { schema: TemplateNotFoundErrorSchema } },
}
export const UrlCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified tracking domain — please login to confirm deletion',
  content: { 'application/json': { schema: UrlCannotDeleteVerifiedErrorSchema } },
}
export const UrlInvalidDomainResponse = {
  description: 'Invalid tracking domain',
  content: { 'application/json': { schema: UrlInvalidDomainErrorSchema } },
}
export const UrlNotFoundResponse = {
  description: 'Unknown tracking domain',
  content: { 'application/json': { schema: UrlNotFoundErrorSchema } },
}
export const ValidationErrorResponse = {
  description: 'One or more request parameters failed validation.',
  content: { 'application/json': { schema: ValidationErrorSchema } },
}
export const WebhookNotFoundResponse = {
  description: 'Unknown webhook',
  content: { 'application/json': { schema: WebhookNotFoundErrorSchema } },
}

export const postAllowlistsAddHandler = defineHandler({
  json: AllowlistsAddRequestSchema,
  response: AllowlistsAddResponseSchema,
})

export const postAllowlistsListHandler = defineHandler({
  json: AllowlistsListRequestSchema,
  response: AllowlistsListResponseSchema,
})

export const postAllowlistsDeleteHandler = defineHandler({
  json: AllowlistsDeleteRequestSchema,
  response: AllowlistsDeleteResponseSchema,
})

export const postExportsInfoHandler = defineHandler({
  json: ExportsInfoRequestSchema,
  response: ExportSchema,
})

export const postExportsListHandler = defineHandler({
  json: ExportsListRequestSchema,
  response: ExportsListResponseSchema,
})

export const postExportsRejectsHandler = defineHandler({
  json: ExportsRejectsRequestSchema,
  response: ExportSchema,
})

export const postExportsWhitelistHandler = defineHandler({
  json: ExportsWhitelistRequestSchema,
  response: ExportSchema,
})

export const postExportsAllowlistHandler = defineHandler({
  json: ExportsAllowlistRequestSchema,
  response: ExportSchema,
})

export const postExportsActivityHandler = defineHandler({
  json: ExportsActivityRequestSchema,
  response: ExportSchema,
})

export const postIpsListHandler = defineHandler({
  json: IPsListRequestSchema,
  response: IPsListResponseSchema,
})

export const postIpsInfoHandler = defineHandler({ json: IPsInfoRequestSchema, response: IPSchema })

export const postIpsProvisionHandler = defineHandler({
  json: IPsProvisionRequestSchema,
  response: IPsProvisionResponseSchema,
})

export const postIpsStartWarmupHandler = defineHandler({
  json: IPsStartWarmupRequestSchema,
  response: IPSchema,
})

export const postIpsCancelWarmupHandler = defineHandler({
  json: IPsCancelWarmupRequestSchema,
  response: IPSchema,
})

export const postIpsSetPoolHandler = defineHandler({
  json: IPsSetPoolRequestSchema,
  response: IPSchema,
})

export const postIpsDeleteHandler = defineHandler({
  json: IPsDeleteRequestSchema,
  response: IPsDeleteResponseSchema,
})

export const postIpsListPoolsHandler = defineHandler({
  json: IPsListPoolsRequestSchema,
  response: IPsListPoolsResponseSchema,
})

export const postIpsPoolInfoHandler = defineHandler({
  json: IPsPoolInfoRequestSchema,
  response: IPsPoolSchema,
})

export const postIpsCreatePoolHandler = defineHandler({
  json: IPsCreatePoolRequestSchema,
  response: IPsPoolSchema,
})

export const postIpsDeletePoolHandler = defineHandler({
  json: IPsDeletePoolRequestSchema,
  response: IPsDeletePoolResponseSchema,
})

export const postIpsCheckCustomDnsHandler = defineHandler({
  json: IPsCheckCustomDnsRequestSchema,
  response: IPsCheckCustomDnsResponseSchema,
})

export const postIpsSetCustomDnsHandler = defineHandler({
  json: IPsSetCustomDnsRequestSchema,
  response: IPSchema,
})

export const postInboundDomainsHandler = defineHandler({
  json: InboundDomainsRequestSchema,
  response: InboundDomainsResponseSchema,
})

export const postInboundAddDomainHandler = defineHandler({
  json: InboundAddDomainRequestSchema,
  response: InboundDomainSchema,
})

export const postInboundCheckDomainHandler = defineHandler({
  json: InboundCheckDomainRequestSchema,
  response: InboundDomainSchema,
})

export const postInboundDeleteDomainHandler = defineHandler({
  json: InboundDeleteDomainRequestSchema,
  response: InboundDomainSchema,
})

export const postInboundRoutesHandler = defineHandler({
  json: InboundRoutesRequestSchema,
  response: InboundRoutesResponseSchema,
})

export const postInboundAddRouteHandler = defineHandler({
  json: InboundAddRouteRequestSchema,
  response: InboundRouteSchema,
})

export const postInboundUpdateRouteHandler = defineHandler({
  json: InboundUpdateRouteRequestSchema,
  response: InboundRouteSchema,
})

export const postInboundDeleteRouteHandler = defineHandler({
  json: InboundDeleteRouteRequestSchema,
  response: InboundRouteSchema,
})

export const postInboundSendRawHandler = defineHandler({
  json: InboundSendRawRequestSchema,
  response: InboundSendRawResponseSchema,
})

export const postMctemplatesInfoHandler = defineHandler({
  json: MctemplatesInfoRequestSchema,
  response: MctemplatesInfoResponseSchema,
})

export const postMctemplatesListHandler = defineHandler({
  json: MctemplatesListRequestSchema,
  response: MctemplatesListResponseSchema,
})

export const postMctemplatesRenderHandler = defineHandler({
  json: MctemplatesRenderRequestSchema,
  response: MctemplatesRenderResponseSchema,
})

export const postMctemplatesTimeSeriesHandler = defineHandler({
  json: MctemplatesTimeSeriesRequestSchema,
  response: MctemplatesTimeSeriesResponseSchema,
})

export const postMessagesSendHandler = defineHandler({
  json: MessagesSendRequestSchema,
  response: MessagesSendResponseSchema,
})

export const postMessagesSendTemplateHandler = defineHandler({
  json: MessagesSendTemplateRequestSchema,
  response: MessagesSendResponseSchema,
})

export const postMessagesSendMcTemplateHandler = defineHandler({
  json: MessagesSendMcTemplateRequestSchema,
  response: MessagesSendResponseSchema,
})

export const postMessagesSearchHandler = defineHandler({
  json: MessagesSearchRequestSchema,
  response: MessagesSearchResponseSchema,
})

export const postMessagesSearchTimeSeriesHandler = defineHandler({
  json: MessagesSearchTimeSeriesRequestSchema,
  response: MessagesSearchTimeSeriesResponseSchema,
})

export const postMessagesInfoHandler = defineHandler({
  json: MessagesInfoRequestSchema,
  response: MessagesInfoResponseSchema,
})

export const postMessagesContentHandler = defineHandler({
  json: MessagesContentRequestSchema,
  response: MessagesContentResponseSchema,
})

export const postMessagesParseHandler = defineHandler({
  json: MessagesParseRequestSchema,
  response: MessagesParseResponseSchema,
})

export const postMessagesSendRawHandler = defineHandler({
  json: MessagesSendRawRequestSchema,
  response: MessagesSendResponseSchema,
})

export const postMessagesListScheduledHandler = defineHandler({
  json: MessagesListScheduledRequestSchema,
  response: MessagesListScheduledResponseSchema,
})

export const postMessagesCancelScheduledHandler = defineHandler({
  json: MessagesCancelScheduledRequestSchema,
  response: MessagesScheduledSchema,
})

export const postMessagesRescheduleHandler = defineHandler({
  json: MessagesRescheduleRequestSchema,
  response: MessagesScheduledSchema,
})

export const postMessagesSendSmsHandler = defineHandler({
  json: MessagesSendSmsRequestSchema,
  response: MessagesSendSmsResponseSchema,
})

export const postMetadataListHandler = defineHandler({
  json: MetadataListRequestSchema,
  response: MetadataListResponseSchema,
})

export const postMetadataAddHandler = defineHandler({
  json: MetadataAddRequestSchema,
  response: MetadataResponseDataSchema,
})

export const postMetadataUpdateHandler = defineHandler({
  json: MetadataUpdateRequestSchema,
  response: MetadataResponseDataSchema,
})

export const postMetadataDeleteHandler = defineHandler({
  json: MetadataDeleteRequestSchema,
  response: MetadataResponseDataSchema,
})

export const postRejectsAddHandler = defineHandler({
  json: RejectsAddRequestSchema,
  response: RejectsAddResponseSchema,
})

export const postRejectsAddSmsHandler = defineHandler({
  json: RejectsAddSmsRequestSchema,
  response: RejectsSmsRejectSchema,
})

export const postRejectsListHandler = defineHandler({
  json: RejectsListRequestSchema,
  response: RejectsListResponseSchema,
})

export const postRejectsListSmsHandler = defineHandler({
  json: RejectsListSmsRequestSchema,
  response: RejectsListSmsResponseSchema,
})

export const postRejectsDeleteHandler = defineHandler({
  json: RejectsDeleteRequestSchema,
  response: RejectsDeleteResponseSchema,
})

export const postRejectsDeleteSmsHandler = defineHandler({
  json: RejectsDeleteSmsRequestSchema,
  response: RejectsSmsRejectSchema,
})

export const postSendersListHandler = defineHandler({
  json: SendersListRequestSchema,
  response: SendersListResponseSchema,
})

export const postSendersDomainsHandler = defineHandler({
  json: SendersDomainsRequestSchema,
  response: SendersDomainsResponseSchema,
})

export const postSendersAddDomainHandler = defineHandler({
  json: SendersAddDomainRequestSchema,
  response: SendersSenderDomainSchema,
})

export const postSendersCheckDomainHandler = defineHandler({
  json: SendersCheckDomainRequestSchema,
  response: SendersSenderDomainSchema,
})

export const postSendersVerifyDomainHandler = defineHandler({
  json: SendersVerifyDomainRequestSchema,
  response: SendersVerifyDomainResponseSchema,
})

export const postSendersInfoHandler = defineHandler({
  json: SendersInfoRequestSchema,
  response: SendersInfoResponseSchema,
})

export const postSendersTimeSeriesHandler = defineHandler({
  json: SendersTimeSeriesRequestSchema,
  response: SendersTimeSeriesResponseSchema,
})

export const postSendersDeleteDomainHandler = defineHandler({
  json: SendersDeleteDomainRequestSchema,
  response: SendersSenderDomainSchema,
})

export const postSubaccountsListHandler = defineHandler({
  json: SubaccountsListRequestSchema,
  response: SubaccountsListResponseSchema,
})

export const postSubaccountsAddHandler = defineHandler({
  json: SubaccountsAddRequestSchema,
  response: SubaccountsSubaccountSchema,
})

export const postSubaccountsInfoHandler = defineHandler({
  json: SubaccountsInfoRequestSchema,
  response: SubaccountsInfoResponseSchema,
})

export const postSubaccountsUpdateHandler = defineHandler({
  json: SubaccountsUpdateRequestSchema,
  response: SubaccountsSubaccountSchema,
})

export const postSubaccountsDeleteHandler = defineHandler({
  json: SubaccountsDeleteRequestSchema,
  response: SubaccountsSubaccountSchema,
})

export const postSubaccountsPauseHandler = defineHandler({
  json: SubaccountsPauseRequestSchema,
  response: SubaccountsSubaccountSchema,
})

export const postSubaccountsResumeHandler = defineHandler({
  json: SubaccountsResumeRequestSchema,
  response: SubaccountsSubaccountSchema,
})

export const postTagsListHandler = defineHandler({
  json: TagsListRequestSchema,
  response: TagsListResponseSchema,
})

export const postTagsDeleteHandler = defineHandler({
  json: TagsDeleteRequestSchema,
  response: TagsDeleteResponseSchema,
})

export const postTagsInfoHandler = defineHandler({
  json: TagsInfoRequestSchema,
  response: TagsInfoResponseSchema,
})

export const postTagsTimeSeriesHandler = defineHandler({
  json: TagsTimeSeriesRequestSchema,
  response: TagsTimeSeriesResponseSchema,
})

export const postTagsAllTimeSeriesHandler = defineHandler({
  json: TagsAllTimeSeriesRequestSchema,
  response: TagsAllTimeSeriesResponseSchema,
})

export const postTemplatesAddHandler = defineHandler({
  json: TemplatesAddRequestSchema,
  response: TemplatesTemplateSchema,
})

export const postTemplatesInfoHandler = defineHandler({
  json: TemplatesInfoRequestSchema,
  response: TemplatesTemplateSchema,
})

export const postTemplatesUpdateHandler = defineHandler({
  json: TemplatesUpdateRequestSchema,
  response: TemplatesTemplateSchema,
})

export const postTemplatesPublishHandler = defineHandler({
  json: TemplatesPublishRequestSchema,
  response: TemplatesTemplateSchema,
})

export const postTemplatesDeleteHandler = defineHandler({
  json: TemplatesDeleteRequestSchema,
  response: TemplatesTemplateSchema,
})

export const postTemplatesListHandler = defineHandler({
  json: TemplatesListRequestSchema,
  response: TemplatesListResponseSchema,
})

export const postTemplatesTimeSeriesHandler = defineHandler({
  json: TemplatesTimeSeriesRequestSchema,
  response: TemplatesTimeSeriesResponseSchema,
})

export const postTemplatesRenderHandler = defineHandler({
  json: TemplatesRenderRequestSchema,
  response: TemplatesRenderResponseSchema,
})

export const postUrlsTrackingDomainsHandler = defineHandler({
  json: UrlsTrackingDomainsRequestSchema,
  response: UrlsTrackingDomainsResponseSchema,
})

export const postUrlsAddTrackingDomainHandler = defineHandler({
  json: UrlsAddTrackingDomainRequestSchema,
  response: TrackingDomainSchema,
})

export const postUrlsCheckTrackingDomainHandler = defineHandler({
  json: UrlsCheckTrackingDomainRequestSchema,
  response: TrackingDomainSchema,
})

export const postUrlsDeleteTrackingDomainHandler = defineHandler({
  json: UrlsDeleteTrackingDomainRequestSchema,
  response: TrackingDomainSchema,
})

export const postUsersInfoHandler = defineHandler({
  json: UsersInfoRequestSchema,
  response: UsersInfoResponseSchema,
})

export const postUsersPingHandler = defineHandler({
  json: UsersPingRequestSchema,
  response: UsersPingResponseSchema,
})

export const postUsersPing2Handler = defineHandler({
  json: UsersPing2RequestSchema,
  response: UsersPing2ResponseSchema,
})

export const postUsersSendersHandler = defineHandler({
  json: UsersSendersRequestSchema,
  response: UsersSendersResponseSchema,
})

export const postWebhooksListHandler = defineHandler({
  json: WebhooksListRequestSchema,
  response: WebhooksListResponseSchema,
})

export const postWebhooksAddHandler = defineHandler({
  json: WebhooksAddRequestSchema,
  response: WebhookSchema,
})

export const postWebhooksInfoHandler = defineHandler({
  json: WebhooksInfoRequestSchema,
  response: WebhookSchema,
})

export const postWebhooksUpdateHandler = defineHandler({
  json: WebhooksUpdateRequestSchema,
  response: WebhookSchema,
})

export const postWebhooksDeleteHandler = defineHandler({
  json: WebhooksDeleteRequestSchema,
  response: WebhookSchema,
})
