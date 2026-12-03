import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApiKeySchema = v.pipe(
  v.pipe(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.description('A valid Mandrill API key'),
        v.metadata({ examples: ['ONzNrsmbtNXoIKyfPmjnig'] }),
      ),
    }),
    v.description('API key field included in request bodies.'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'ApiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(v.string(), v.description('Status of the response, typically "error"')),
      code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric error code')),
      name: v.pipe(v.string(), v.description('Machine-friendly error name')),
      message: v.pipe(v.string(), v.description('Human-readable error message')),
    }),
    v.description('Standard error payload returned on API errors.'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: -100,
          name: 'GeneralError',
          message: 'An unknown error occurred processing your request. Please try again later.',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExportNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown export job'),
    v.metadata({
      examples: [
        { status: 'error', code: 9, name: 'Unknown_Export', message: 'Unknown Export: abc123' },
      ],
    }),
  ),
  v.metadata({ ref: 'ExportNotFoundError' }),
)

export type ExportNotFoundError = v.InferOutput<typeof ExportNotFoundErrorSchema>

export const IPInvalidCustomDnsErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Invalid custom DNS configuration'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 19,
          name: 'Invalid_CustomDNS',
          message:
            "The domain name is not configured for use as the dedicated IP's custom reverse DNS.",
        },
      ],
    }),
  ),
  v.metadata({ ref: 'IPInvalidCustomDnsError' }),
)

export type IPInvalidCustomDnsError = v.InferOutput<typeof IPInvalidCustomDnsErrorSchema>

export const IPInvalidDeletePoolErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Cannot delete default pool or non-empty pool'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 17,
          name: 'Invalid_DeleteDefaultPool',
          message: 'You cannot delete your default pool',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'IPInvalidDeletePoolError' }),
)

export type IPInvalidDeletePoolError = v.InferOutput<typeof IPInvalidDeletePoolErrorSchema>

export const IPInvalidEmptyDefaultPoolErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Cannot leave default pool empty'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 16,
          name: 'Invalid_EmptyDefaultPool',
          message: 'You cannot remove the last IP from your default pool',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'IPInvalidEmptyDefaultPoolError' }),
)

export type IPInvalidEmptyDefaultPoolError = v.InferOutput<
  typeof IPInvalidEmptyDefaultPoolErrorSchema
>

export const IPNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown dedicated IP'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 13,
          name: 'Unknown_IP',
          message: 'No dedicated IP with address 127.0.0.1',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'IPNotFoundError' }),
)

export type IPNotFoundError = v.InferOutput<typeof IPNotFoundErrorSchema>

export const IPOrPoolNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown IP or pool'),
    v.metadata({
      examples: [
        { status: 'error', code: 13, name: 'Unknown_IP', message: 'No dedicated IP or pool found' },
      ],
    }),
  ),
  v.metadata({ ref: 'IPOrPoolNotFoundError' }),
)

export type IPOrPoolNotFoundError = v.InferOutput<typeof IPOrPoolNotFoundErrorSchema>

export const IPPoolNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown IP pool'),
    v.metadata({
      examples: [
        { status: 'error', code: 15, name: 'Unknown_Pool', message: 'No pool named main-pool' },
      ],
    }),
  ),
  v.metadata({ ref: 'IPPoolNotFoundError' }),
)

export type IPPoolNotFoundError = v.InferOutput<typeof IPPoolNotFoundErrorSchema>

export const InboundDomainNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown inbound domain'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 8,
          name: 'Unknown_InboundDomain',
          message: 'Unknown Inbound Domain: mandrill.com',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'InboundDomainNotFoundError' }),
)

export type InboundDomainNotFoundError = v.InferOutput<typeof InboundDomainNotFoundErrorSchema>

export const InboundRouteNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown inbound route'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 22,
          name: 'Unknown_InboundRoute',
          message: 'No route exists with the id 1234',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'InboundRouteNotFoundError' }),
)

export type InboundRouteNotFoundError = v.InferOutput<typeof InboundRouteNotFoundErrorSchema>

export const InvalidKeyErrorSchema = v.pipe(
  v.pipe(
    v.intersect([
      ErrorSchema,
      v.partial(v.object({ name: v.literal('Invalid_Key'), code: v.literal(401) })),
    ]),
    v.description('The provided API key is not valid or is missing.'),
    v.metadata({
      examples: [{ status: 'error', code: 401, name: 'Invalid_Key', message: 'Invalid API key' }],
    }),
  ),
  v.metadata({ ref: 'InvalidKeyError' }),
)

export type InvalidKeyError = v.InferOutput<typeof InvalidKeyErrorSchema>

export const MctemplateInvalidVersionErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Invalid mc_template_version parameter'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 400,
          name: 'Invalid_Version',
          message: 'mc_template_version must be either "draft" or "published"',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MctemplateInvalidVersionError' }),
)

export type MctemplateInvalidVersionError = v.InferOutput<
  typeof MctemplateInvalidVersionErrorSchema
>

export const MctemplateNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Mailchimp template not found'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 11,
          name: 'Unknown_Message',
          message: 'No Mailchimp template found with id 12345',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MctemplateNotFoundError' }),
)

export type MctemplateNotFoundError = v.InferOutput<typeof MctemplateNotFoundErrorSchema>

export const MessageNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Message not found'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 11,
          name: 'Unknown_Message',
          message: 'No message exists with the id McyuzyCS5M3bubeGPP-XVA',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MessageNotFoundError' }),
)

export type MessageNotFoundError = v.InferOutput<typeof MessageNotFoundErrorSchema>

export const MessageServiceUnavailableErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Service unavailable'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: -2,
          name: 'ServiceUnavailable',
          message: 'Service Temporarily Unavailable',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MessageServiceUnavailableError' }),
)

export type MessageServiceUnavailableError = v.InferOutput<
  typeof MessageServiceUnavailableErrorSchema
>

export const MessageSmsSubaccountNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown subaccount for SMS message'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 12,
          name: 'Unknown_Subaccount',
          message: 'No subaccount exists with the id customer-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MessageSmsSubaccountNotFoundError' }),
)

export type MessageSmsSubaccountNotFoundError = v.InferOutput<
  typeof MessageSmsSubaccountNotFoundErrorSchema
>

export const MessageSubaccountNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown subaccount'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 12,
          name: 'Unknown_Subaccount',
          message: 'No subaccount exists with the id customer-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MessageSubaccountNotFoundError' }),
)

export type MessageSubaccountNotFoundError = v.InferOutput<
  typeof MessageSubaccountNotFoundErrorSchema
>

export const MessageTemplateOrSubaccountNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Template or subaccount not found'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 5,
          name: 'Unknown_Template',
          message: 'No such template "MyTemplate"',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MessageTemplateOrSubaccountNotFoundError' }),
)

export type MessageTemplateOrSubaccountNotFoundError = v.InferOutput<
  typeof MessageTemplateOrSubaccountNotFoundErrorSchema
>

export const MetadataNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown metadata field'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 24,
          name: 'Unknown_MetadataField',
          message: 'Invalid metadata field name: group_id',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MetadataNotFoundError' }),
)

export type MetadataNotFoundError = v.InferOutput<typeof MetadataNotFoundErrorSchema>

export const PaymentRequiredErrorSchema = v.pipe(
  v.pipe(
    v.intersect([
      ErrorSchema,
      v.partial(v.object({ name: v.literal('PaymentRequired'), code: v.literal(10) })),
    ]),
    v.description(
      'The account does not have the required paid plan or billing status to perform this action.',
    ),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 10,
          name: 'PaymentRequired',
          message: 'Email scheduling is only available for accounts with a positive balance.',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PaymentRequiredError' }),
)

export type PaymentRequiredError = v.InferOutput<typeof PaymentRequiredErrorSchema>

export const RejectEmailNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Email not found in rejection list or unknown subaccount'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 4,
          name: 'Invalid_Reject',
          message: 'Email address is not in the rejection list and is not invalid',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectEmailNotFoundError' }),
)

export type RejectEmailNotFoundError = v.InferOutput<typeof RejectEmailNotFoundErrorSchema>

export const RejectPhoneNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Phone number not found in rejection list or unknown subaccount'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 4,
          name: 'Invalid_Reject',
          message: 'Phone number is not in the rejection list',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectPhoneNotFoundError' }),
)

export type RejectPhoneNotFoundError = v.InferOutput<typeof RejectPhoneNotFoundErrorSchema>

export const RejectSubaccountNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown subaccount'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 12,
          name: 'Unknown_Subaccount',
          message: 'No subaccount exists with the id customer-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectSubaccountNotFoundError' }),
)

export type RejectSubaccountNotFoundError = v.InferOutput<
  typeof RejectSubaccountNotFoundErrorSchema
>

export const RequestLimitExceededErrorSchema = v.pipe(
  v.pipe(
    v.intersect([
      ErrorSchema,
      v.partial(v.object({ name: v.literal('RequestLimitExceeded'), code: v.literal(429) })),
    ]),
    v.description('The request has been rate-limited. Slow down and retry after a brief delay.'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 429,
          name: 'RequestLimitExceeded',
          message: 'Too Many Requests attempted recently',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RequestLimitExceededError' }),
)

export type RequestLimitExceededError = v.InferOutput<typeof RequestLimitExceededErrorSchema>

export const SenderCannotDeleteVerifiedErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Cannot delete verified sender domain'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 28,
          name: 'Invalid_Verified_Domain',
          message:
            'Cannot delete verified domain "example.com" via API - please login to confirm deletion',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SenderCannotDeleteVerifiedError' }),
)

export type SenderCannotDeleteVerifiedError = v.InferOutput<
  typeof SenderCannotDeleteVerifiedErrorSchema
>

export const SenderDomainNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown sender domain'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 8,
          name: 'Unknown_Domain',
          message: 'No such domain "example.com"',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SenderDomainNotFoundError' }),
)

export type SenderDomainNotFoundError = v.InferOutput<typeof SenderDomainNotFoundErrorSchema>

export const SenderNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown sender'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 2,
          name: 'Unknown_Sender',
          message: 'No such sender "example@mandrill.com"',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SenderNotFoundError' }),
)

export type SenderNotFoundError = v.InferOutput<typeof SenderNotFoundErrorSchema>

export const ServerErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('An unexpected internal server error occurred.'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: -1,
          name: 'GeneralError',
          message: 'An unknown error occurred processing your request. Please try again later.',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ServerError' }),
)

export type ServerError = v.InferOutput<typeof ServerErrorSchema>

export const SubaccountNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown subaccount'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 12,
          name: 'Unknown_Subaccount',
          message: 'No subaccount exists with the id customer-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SubaccountNotFoundError' }),
)

export type SubaccountNotFoundError = v.InferOutput<typeof SubaccountNotFoundErrorSchema>

export const TagInvalidNameErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Invalid tag name'),
    v.metadata({
      examples: [
        { status: 'error', code: 1, name: 'Invalid_Tag_Name', message: 'no such tag "mytag"' },
      ],
    }),
  ),
  v.metadata({ ref: 'TagInvalidNameError' }),
)

export type TagInvalidNameError = v.InferOutput<typeof TagInvalidNameErrorSchema>

export const TemplateInvalidDataErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Invalid template data'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 6,
          name: 'Invalid_Template',
          message: 'A template with name "MyTemplate" already exists',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'TemplateInvalidDataError' }),
)

export type TemplateInvalidDataError = v.InferOutput<typeof TemplateInvalidDataErrorSchema>

export const TemplateNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Template not found'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 5,
          name: 'Unknown_Template',
          message: 'No such template "MyTemplate"',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'TemplateNotFoundError' }),
)

export type TemplateNotFoundError = v.InferOutput<typeof TemplateNotFoundErrorSchema>

export const UrlCannotDeleteVerifiedErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Cannot delete verified tracking domain'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 29,
          name: 'Invalid_Verified_TrackingDomain',
          message:
            'Cannot delete verified tracking domain "track.example.com" via API - please login to confirm deletion',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'UrlCannotDeleteVerifiedError' }),
)

export type UrlCannotDeleteVerifiedError = v.InferOutput<typeof UrlCannotDeleteVerifiedErrorSchema>

export const UrlInvalidDomainErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Invalid tracking domain'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 400,
          name: 'MC_Exception_InvalidTrackingDomain',
          message: "'invalid.example.com' contains characters that violate RFC-5321",
        },
      ],
    }),
  ),
  v.metadata({ ref: 'UrlInvalidDomainError' }),
)

export type UrlInvalidDomainError = v.InferOutput<typeof UrlInvalidDomainErrorSchema>

export const UrlNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown tracking domain'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: 21,
          name: 'Unknown_TrackingDomain',
          message: "No tracking domain exists with the name 'track.example.com'",
        },
      ],
    }),
  ),
  v.metadata({ ref: 'UrlNotFoundError' }),
)

export type UrlNotFoundError = v.InferOutput<typeof UrlNotFoundErrorSchema>

export const ValidationErrorSchema = v.pipe(
  v.pipe(
    v.intersect([ErrorSchema, v.partial(v.object({ name: v.literal('ValidationError') }))]),
    v.description('One or more request parameters failed validation.'),
    v.metadata({
      examples: [
        {
          status: 'error',
          code: -2,
          name: 'ValidationError',
          message: 'Validation error: {\\"email\\":\\"Not a valid email address\\"}',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const WebhookNotFoundErrorSchema = v.pipe(
  v.pipe(
    ErrorSchema,
    v.description('Unknown webhook'),
    v.metadata({
      examples: [
        { status: 'error', code: 3, name: 'Unknown_Webhook', message: 'Unknown hook ID 15' },
      ],
    }),
  ),
  v.metadata({ ref: 'WebhookNotFoundError' }),
)

export type WebhookNotFoundError = v.InferOutput<typeof WebhookNotFoundErrorSchema>

export const MergeVarSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Merge variable name (case-insensitive, may not start with _)'),
          v.metadata({ examples: ['merge1'] }),
        ),
        content: v.pipe(
          v.string(),
          v.description('Content value for the merge variable'),
          v.metadata({ examples: ['merge1 content'] }),
        ),
      }),
    ),
    v.description('Merge variable for template content injection'),
  ),
  v.metadata({ ref: 'MergeVar' }),
)

export type MergeVar = v.InferOutput<typeof MergeVarSchema>

export const SenderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description("The sender's email address"),
          v.metadata({ examples: ['sender.example@mandrillapp.com'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('UTC timestamp when first seen'),
          v.metadata({ examples: ['2013-01-01 15:30:27'] }),
        ),
        sent: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total messages sent by this sender'),
        ),
        hard_bounces: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of hard bounces by this sender'),
        ),
        soft_bounces: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of soft bounces by this sender'),
        ),
        rejects: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of rejected messages by this sender'),
        ),
        complaints: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of spam complaints for this sender'),
        ),
        unsubs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of unsubscribe requests for this sender'),
        ),
        opens: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of times messages by this sender have been opened'),
        ),
        clicks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of tracked URL clicks by this sender'),
        ),
        unique_clicks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of unique clicks for emails sent by this sender'),
        ),
        unique_opens: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of unique opens for emails sent by this sender'),
        ),
      }),
    ),
    v.description('Information about a sending address used by the account.'),
  ),
  v.metadata({ ref: 'Sender' }),
)

export type Sender = v.InferOutput<typeof SenderSchema>

export const StatsWindowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        sent: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of emails sent')),
        hard_bounces: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of emails that hard bounced'),
        ),
        soft_bounces: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of emails that soft bounced'),
        ),
        rejects: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of emails rejected'),
        ),
        complaints: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of spam complaints'),
        ),
        unsubs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of unsubscribe requests'),
        ),
        opens: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of times emails were opened'),
        ),
        unique_opens: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of unique opens'),
        ),
        clicks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of tracked URL clicks'),
        ),
        unique_clicks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of unique clicks'),
        ),
      }),
    ),
    v.description('Aggregate sending statistics for a time window'),
  ),
  v.metadata({ ref: 'StatsWindow' }),
)

export type StatsWindow = v.InferOutput<typeof StatsWindowSchema>

export const AllowlistsAddRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('An email address to add to the allowlist'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('An optional description of why the email was added to the allowlist'),
            v.metadata({ examples: ['Internal support address'] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for adding an email to the allowlist'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          email: 'user@example.com',
          comment: 'Internal support address',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'AllowlistsAddRequest' }),
)

export type AllowlistsAddRequest = v.InferOutput<typeof AllowlistsAddRequestSchema>

export const AllowlistsAddResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address you provided'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      added: v.pipe(
        v.boolean(),
        v.description('Whether the operation succeeded'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Response for adding an email to the allowlist'),
    v.metadata({ examples: [{ email: 'user@example.com', added: true }] }),
  ),
  v.metadata({ ref: 'AllowlistsAddResponse' }),
)

export type AllowlistsAddResponse = v.InferOutput<typeof AllowlistsAddResponseSchema>

export const AllowlistsDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address to remove from the allowlist'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for removing an email from the allowlist'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com' }] }),
  ),
  v.metadata({ ref: 'AllowlistsDeleteRequest' }),
)

export type AllowlistsDeleteRequest = v.InferOutput<typeof AllowlistsDeleteRequestSchema>

export const AllowlistsDeleteResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address that was removed from the allowlist'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the address was deleted successfully'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Response for removing an email from the allowlist'),
    v.metadata({ examples: [{ email: 'user@example.com', deleted: true }] }),
  ),
  v.metadata({ ref: 'AllowlistsDeleteResponse' }),
)

export type AllowlistsDeleteResponse = v.InferOutput<typeof AllowlistsDeleteResponseSchema>

export const AllowlistsListRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          email: v.pipe(
            v.string(),
            v.description('An optional email address or prefix to search by'),
            v.metadata({ examples: ['user'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for retrieving the allowlist'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user' }] }),
  ),
  v.metadata({ ref: 'AllowlistsListRequest' }),
)

export type AllowlistsListRequest = v.InferOutput<typeof AllowlistsListRequestSchema>

export const AllowlistsListResponseSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address that is allowlisted'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        detail: v.pipe(
          v.string(),
          v.description('A description of why the email was allowlisted'),
          v.metadata({ examples: ['Internal support address'] }),
        ),
        created_at: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
          v.description('When the email was added to the allowlist'),
          v.metadata({ examples: ['2013-01-01 15:30:32'] }),
        ),
      }),
    ),
    v.description('Response containing up to 1000 allowlist entries'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'AllowlistsListResponse' }),
)

export type AllowlistsListResponse = v.InferOutput<typeof AllowlistsListResponseSchema>

export const ExportsActivityRequestSchema = v.pipe(
  v.pipe(
    v.object({
      key: ApiKeySchema,
      notify_email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Optional email address to notify when the export job has finished'),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
      ),
      date_from: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
          v.description('Start date as a UTC string in YYYY-MM-DD HH:MM:SS format'),
          v.metadata({ examples: ['2013-01-01 12:53:01'] }),
        ),
      ),
      date_to: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
          v.description('End date as a UTC string in YYYY-MM-DD HH:MM:SS format'),
          v.metadata({ examples: ['2013-01-06 13:42:18'] }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('A tag name'),
              v.metadata({ examples: ['example-tag'] }),
            ),
          ),
          v.description(
            'Array of tag names to narrow the export to; will match messages that contain ANY of the tags',
          ),
          v.metadata({ examples: [['example-tag']] }),
        ),
      ),
      senders: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('A sender email address'),
              v.metadata({ examples: ['test@example.com'] }),
            ),
          ),
          v.description('Array of sender email addresses to narrow the export to'),
          v.metadata({ examples: [['test@example.com']] }),
        ),
      ),
      states: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist(['sent', 'rejected', 'bounced', 'soft-bounced', 'spam', 'unsub']),
              v.description('A message state'),
            ),
          ),
          v.description(
            'Array of message states to narrow the export to; messages with ANY of the states will be included',
          ),
          v.metadata({ examples: [['sent']] }),
        ),
      ),
      api_keys: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('An API key associated with your account'),
              v.metadata({ examples: ['ONzNrsmbtNXoIKyfPmjnig'] }),
            ),
          ),
          v.description(
            'Array of API keys to narrow the export to; messages sent with ANY of the keys will be included',
          ),
          v.metadata({ examples: [['ONzNrsmbtNXoIKyfPmjnig']] }),
        ),
      ),
    }),
    v.description('Request parameters for exporting activity history with optional filters'),
  ),
  v.metadata({ ref: 'ExportsActivityRequest' }),
)

export type ExportsActivityRequest = v.InferOutput<typeof ExportsActivityRequestSchema>

export const ExportSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)),
        v.description('Unique identifier for this export job'),
        v.metadata({ examples: ['2013-01-01 12:20:28.13842'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        v.description('Date and time the export job was created in UTC YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2013-01-01 12:30:28'] }),
      ),
      type: v.pipe(
        v.picklist(['reject', 'whitelist', 'allowlist', 'activity']),
        v.description('Type of export job'),
        v.metadata({ examples: ['reject'] }),
      ),
      finished_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))),
          v.description(
            'Date and time the export job finished in UTC YYYY-MM-DD HH:MM:SS format, or null if not finished',
          ),
          v.metadata({ examples: ['2013-01-01 12:35:28'] }),
        ),
      ),
      state: v.pipe(
        v.picklist(['waiting', 'working', 'complete', 'error']),
        v.description('Current state of the export job'),
        v.metadata({ examples: ['waiting'] }),
      ),
      result_url: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'URL to download the export results when job is complete, or null if not ready',
          ),
          v.metadata({ examples: ['https://example.com/export-results.zip'] }),
        ),
      ),
    }),
    v.description('Export job information including status and download URL when complete'),
  ),
  v.metadata({ ref: 'Export' }),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const ExportsActivityResponseSchema = ExportSchema

export type ExportsActivityResponse = v.InferOutput<typeof ExportsActivityResponseSchema>

export const ExportsAllowlistRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          notify_email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Optional email address to notify when the export job has finished'),
            v.metadata({ examples: ['admin@example.com'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for exporting the rejection allowlist'),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
    }),
  ),
  v.metadata({ ref: 'ExportsAllowlistRequest' }),
)

export type ExportsAllowlistRequest = v.InferOutput<typeof ExportsAllowlistRequestSchema>

export const ExportsAllowlistResponseSchema = ExportSchema

export type ExportsAllowlistResponse = v.InferOutput<typeof ExportsAllowlistResponseSchema>

export const ExportsInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('Export job identifier'),
          v.metadata({ examples: ['2013-01-01 12:20:28.13842'] }),
        ),
      }),
    ]),
    v.description('Request payload for retrieving export job information'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '2013-01-01 12:20:28.13842' }] }),
  ),
  v.metadata({ ref: 'ExportsInfoRequest' }),
)

export type ExportsInfoRequest = v.InferOutput<typeof ExportsInfoRequestSchema>

export const ExportsInfoResponseSchema = ExportSchema

export type ExportsInfoResponse = v.InferOutput<typeof ExportsInfoResponseSchema>

export const ExportsListRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing export jobs'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'ExportsListRequest' }),
)

export type ExportsListRequest = v.InferOutput<typeof ExportsListRequestSchema>

export const ExportsListResponseSchema = v.pipe(
  v.pipe(v.array(ExportSchema), v.description('List of export jobs for the account')),
  v.metadata({ ref: 'ExportsListResponse' }),
)

export type ExportsListResponse = v.InferOutput<typeof ExportsListResponseSchema>

export const ExportsRejectsRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          notify_email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Optional email address to notify when the export job has finished'),
            v.metadata({ examples: ['admin@example.com'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for exporting the rejection blacklist'),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
    }),
  ),
  v.metadata({ ref: 'ExportsRejectsRequest' }),
)

export type ExportsRejectsRequest = v.InferOutput<typeof ExportsRejectsRequestSchema>

export const ExportsRejectsResponseSchema = ExportSchema

export type ExportsRejectsResponse = v.InferOutput<typeof ExportsRejectsResponseSchema>

export const ExportsWhitelistRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          notify_email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Optional email address to notify when the export job has finished'),
            v.metadata({ examples: ['admin@example.com'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for exporting the rejection allowlist (legacy endpoint)'),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
    }),
  ),
  v.metadata({ ref: 'ExportsWhitelistRequest' }),
)

export type ExportsWhitelistRequest = v.InferOutput<typeof ExportsWhitelistRequestSchema>

export const ExportsWhitelistResponseSchema = ExportSchema

export type ExportsWhitelistResponse = v.InferOutput<typeof ExportsWhitelistResponseSchema>

export const IPsCancelWarmupRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        ip: v.pipe(
          v.string(),
          v.description('A dedicated IP address'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
      }),
    ]),
    v.description('Request payload for cancelling the warmup process for a dedicated IP'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }] }),
  ),
  v.metadata({ ref: 'IPsCancelWarmupRequest' }),
)

export type IPsCancelWarmupRequest = v.InferOutput<typeof IPsCancelWarmupRequestSchema>

export const IPsWarmupStatusSchema = v.pipe(
  v.pipe(
    v.object({
      warming_up: v.pipe(
        v.boolean(),
        v.description('Whether the IP is currently in warmup mode'),
        v.metadata({ examples: [true] }),
      ),
      start_at: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The start time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
          ),
          v.metadata({ examples: ['2013-03-01 12:00:01'] }),
        ),
      ),
      end_at: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The end date and time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
          ),
          v.metadata({ examples: ['2013-03-31 12:00:01'] }),
        ),
      ),
    }),
    v.description("Information about an IP's warmup status and schedule"),
    v.metadata({
      examples: [
        { warming_up: true, start_at: '2013-03-01 12:00:01', end_at: '2013-03-31 12:00:01' },
      ],
    }),
  ),
  v.metadata({ ref: 'IPsWarmupStatus' }),
)

export type IPsWarmupStatus = v.InferOutput<typeof IPsWarmupStatusSchema>

export const IPSchema = v.pipe(
  v.pipe(
    v.object({
      ip: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('The IP address (IPv4)'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description(
          'The date and time that the dedicated IP was created as a UTC string in YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2013-01-01 15:50:21'] }),
      ),
      pool: v.pipe(
        v.string(),
        v.description('The name of the pool that this dedicated IP belongs to'),
        v.metadata({ examples: ['Main Pool'] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('The domain name (reverse DNS) of this dedicated IP'),
        v.metadata({ examples: ['mail1.example.mandrillapp.com'] }),
      ),
      custom_dns: v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether custom DNS has been configured for this IP'),
            v.metadata({ examples: [true] }),
          ),
          valid: v.pipe(
            v.boolean(),
            v.description("Whether the IP's custom DNS is currently valid"),
            v.metadata({ examples: [true] }),
          ),
          error: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                "If the IP's custom DNS is invalid, this will include details about the error",
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.description("Information about the IP's custom DNS configuration"),
      ),
      warmup: v.pipe(
        IPsWarmupStatusSchema,
        v.description("Information about the IP's warmup status"),
      ),
    }),
    v.description(
      'Information about a dedicated IP address including warmup status and custom DNS configuration',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'IP' }),
)

export type IP = v.InferOutput<typeof IPSchema>

export const IPsCancelWarmupResponseSchema = IPSchema

export type IPsCancelWarmupResponse = v.InferOutput<typeof IPsCancelWarmupResponseSchema>

export const IPsCheckCustomDnsRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        ip: v.pipe(
          v.string(),
          v.description('A dedicated IP address'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('The domain name to test'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ]),
    v.description(
      'Request payload for testing whether a domain name is valid for use as the custom reverse DNS for a dedicated IP',
    ),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
    }),
  ),
  v.metadata({ ref: 'IPsCheckCustomDnsRequest' }),
)

export type IPsCheckCustomDnsRequest = v.InferOutput<typeof IPsCheckCustomDnsRequestSchema>

export const IPsCheckCustomDnsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      valid: v.pipe(
        v.boolean(),
        v.description(
          'Whether the domain name has a correctly-configured A record pointing to the IP address',
        ),
        v.metadata({ examples: [true] }),
      ),
      error: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "If valid is false, this will contain details about why the domain's A record is incorrect",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description('Validation results for custom DNS domain configuration'),
    v.metadata({ examples: [{ valid: true, error: null }] }),
  ),
  v.metadata({ ref: 'IPsCheckCustomDnsResponse' }),
)

export type IPsCheckCustomDnsResponse = v.InferOutput<typeof IPsCheckCustomDnsResponseSchema>

export const IPsCreatePoolRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        pool: v.pipe(
          v.string(),
          v.description('The name of a pool to create'),
          v.metadata({ examples: ['New Pool'] }),
        ),
      }),
    ]),
    v.description('Request payload for creating a dedicated IP pool'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'New Pool' }] }),
  ),
  v.metadata({ ref: 'IPsCreatePoolRequest' }),
)

export type IPsCreatePoolRequest = v.InferOutput<typeof IPsCreatePoolRequestSchema>

export const IPsPoolSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description("This pool's name"),
        v.metadata({ examples: ['Main Pool'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description(
          'The date and time that this pool was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2013-01-01 12:15:12'] }),
      ),
      ips: v.pipe(v.array(IPSchema), v.description('The dedicated IPs in this pool')),
    }),
    v.description('Information about a dedicated IP pool including all IPs in the pool'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'IPsPool' }),
)

export type IPsPool = v.InferOutput<typeof IPsPoolSchema>

export const IPsCreatePoolResponseSchema = IPsPoolSchema

export type IPsCreatePoolResponse = v.InferOutput<typeof IPsCreatePoolResponseSchema>

export const IPsDeletePoolRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        pool: v.pipe(
          v.string(),
          v.description('The name of a pool to delete'),
          v.metadata({ examples: ['Main Pool'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting a dedicated IP pool'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }] }),
  ),
  v.metadata({ ref: 'IPsDeletePoolRequest' }),
)

export type IPsDeletePoolRequest = v.InferOutput<typeof IPsDeletePoolRequestSchema>

export const IPsDeletePoolResponseSchema = v.pipe(
  v.pipe(
    v.object({
      pool: v.pipe(
        v.string(),
        v.description('The name of the pool that was deleted'),
        v.metadata({ examples: ['Test Pool'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the pool was successfully deleted'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Response for dedicated IP pool deletion operation'),
    v.metadata({ examples: [{ pool: 'Test Pool', deleted: true }] }),
  ),
  v.metadata({ ref: 'IPsDeletePoolResponse' }),
)

export type IPsDeletePoolResponse = v.InferOutput<typeof IPsDeletePoolResponseSchema>

export const IPsDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        ip: v.pipe(
          v.string(),
          v.description('The dedicated IP to remove from your account'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting a dedicated IP'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }] }),
  ),
  v.metadata({ ref: 'IPsDeleteRequest' }),
)

export type IPsDeleteRequest = v.InferOutput<typeof IPsDeleteRequestSchema>

export const IPsDeleteResponseSchema = v.pipe(
  v.pipe(
    v.object({
      ip: v.pipe(
        v.string(),
        v.description('The IP address that was deleted'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the IP was successfully deleted'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Response for dedicated IP deletion operation'),
    v.metadata({ examples: [{ ip: '127.0.0.1', deleted: true }] }),
  ),
  v.metadata({ ref: 'IPsDeleteResponse' }),
)

export type IPsDeleteResponse = v.InferOutput<typeof IPsDeleteResponseSchema>

export const IPsInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        ip: v.pipe(
          v.string(),
          v.description('A dedicated IP address'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
      }),
    ]),
    v.description('Request payload for retrieving information about a single dedicated IP'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }] }),
  ),
  v.metadata({ ref: 'IPsInfoRequest' }),
)

export type IPsInfoRequest = v.InferOutput<typeof IPsInfoRequestSchema>

export const IPsInfoResponseSchema = IPSchema

export type IPsInfoResponse = v.InferOutput<typeof IPsInfoResponseSchema>

export const IPsListPoolsRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing dedicated IP pools'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'IPsListPoolsRequest' }),
)

export type IPsListPoolsRequest = v.InferOutput<typeof IPsListPoolsRequestSchema>

export const IPsListPoolsResponseSchema = v.pipe(
  v.pipe(v.array(IPsPoolSchema), v.description('Array of dedicated IP pool information')),
  v.metadata({ ref: 'IPsListPoolsResponse' }),
)

export type IPsListPoolsResponse = v.InferOutput<typeof IPsListPoolsResponseSchema>

export const IPsListRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing dedicated IPs'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'IPsListRequest' }),
)

export type IPsListRequest = v.InferOutput<typeof IPsListRequestSchema>

export const IPsListResponseSchema = v.pipe(
  v.pipe(v.array(IPSchema), v.description('Array of dedicated IP information')),
  v.metadata({ ref: 'IPsListResponse' }),
)

export type IPsListResponse = v.InferOutput<typeof IPsListResponseSchema>

export const IPsPoolInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        pool: v.pipe(
          v.string(),
          v.description('A pool name'),
          v.metadata({ examples: ['Main Pool'] }),
        ),
      }),
    ]),
    v.description('Request payload for describing a single dedicated IP pool'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }] }),
  ),
  v.metadata({ ref: 'IPsPoolInfoRequest' }),
)

export type IPsPoolInfoRequest = v.InferOutput<typeof IPsPoolInfoRequestSchema>

export const IPsPoolInfoResponseSchema = IPsPoolSchema

export type IPsPoolInfoResponse = v.InferOutput<typeof IPsPoolInfoResponseSchema>

export const IPsProvisionRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          warmup: v.pipe(
            v.boolean(),
            v.description('Whether to enable warmup mode for the IP'),
            v.metadata({ examples: [false] }),
          ),
          pool: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The ID of the pool to add the dedicated IP to, or null to use your account's default pool",
            ),
            v.metadata({ examples: ['Main Pool'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for provisioning an additional dedicated IP'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', warmup: false, pool: 'Main Pool' }] }),
  ),
  v.metadata({ ref: 'IPsProvisionRequest' }),
)

export type IPsProvisionRequest = v.InferOutput<typeof IPsProvisionRequestSchema>

export const IPsProvisionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      requested_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)?$/)),
        v.description(
          'The date and time that the request was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS[.fraction] format',
        ),
        v.metadata({ examples: ['2013-01-01 01:52:21.123456'] }),
      ),
    }),
    v.description('Response for dedicated IP provisioning request'),
    v.metadata({ examples: [{ requested_at: '2013-01-01 01:52:21.123456' }] }),
  ),
  v.metadata({ ref: 'IPsProvisionResponse' }),
)

export type IPsProvisionResponse = v.InferOutput<typeof IPsProvisionResponseSchema>

export const IPsSetCustomDnsRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        ip: v.pipe(
          v.string(),
          v.description('A dedicated IP address'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description("A domain name to set as the dedicated IP's custom DNS name"),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for configuring the custom DNS name for a dedicated IP'),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
    }),
  ),
  v.metadata({ ref: 'IPsSetCustomDnsRequest' }),
)

export type IPsSetCustomDnsRequest = v.InferOutput<typeof IPsSetCustomDnsRequestSchema>

export const IPsSetCustomDnsResponseSchema = IPSchema

export type IPsSetCustomDnsResponse = v.InferOutput<typeof IPsSetCustomDnsResponseSchema>

export const IPsSetPoolRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        ip: v.pipe(
          v.string(),
          v.description('A dedicated IP address'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
        pool: v.pipe(
          v.string(),
          v.description('The name of the new pool to add the dedicated IP to'),
          v.metadata({ examples: ['Main Pool'] }),
        ),
        create_pool: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to create the pool if it does not exist; if false and the pool does not exist, an Unknown_Pool will be thrown',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for moving a dedicated IP to a different pool'),
    v.metadata({
      examples: [
        { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', pool: 'Main Pool', create_pool: false },
      ],
    }),
  ),
  v.metadata({ ref: 'IPsSetPoolRequest' }),
)

export type IPsSetPoolRequest = v.InferOutput<typeof IPsSetPoolRequestSchema>

export const IPsSetPoolResponseSchema = IPSchema

export type IPsSetPoolResponse = v.InferOutput<typeof IPsSetPoolResponseSchema>

export const IPsStartWarmupRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        ip: v.pipe(
          v.string(),
          v.description('A dedicated IP address'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
      }),
    ]),
    v.description('Request payload for beginning the warmup process for a dedicated IP'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }] }),
  ),
  v.metadata({ ref: 'IPsStartWarmupRequest' }),
)

export type IPsStartWarmupRequest = v.InferOutput<typeof IPsStartWarmupRequestSchema>

export const IPsStartWarmupResponseSchema = IPSchema

export type IPsStartWarmupResponse = v.InferOutput<typeof IPsStartWarmupResponseSchema>

export const InboundAddDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('A domain name for inbound email delivery'),
          v.metadata({ examples: ['inbound.example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for adding an inbound domain'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }] }),
  ),
  v.metadata({ ref: 'InboundAddDomainRequest' }),
)

export type InboundAddDomainRequest = v.InferOutput<typeof InboundAddDomainRequestSchema>

export const InboundDomainSchema = v.pipe(
  v.pipe(
    v.strictObject({
      domain: v.pipe(
        v.string(),
        v.description('The inbound domain name'),
        v.metadata({ examples: ['inbound.example.com'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)),
        v.description(
          'When the domain was added to the account (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
        ),
        v.metadata({ examples: ['2025-08-29 18:47:58.03116'] }),
      ),
      valid_mx: v.pipe(
        v.boolean(),
        v.description('Whether the MX records are properly configured for inbound delivery'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Inbound email domain configuration and status'),
    v.metadata({
      examples: [
        { domain: 'inbound.example.com', created_at: '2025-08-29 18:47:58.03116', valid_mx: true },
      ],
    }),
  ),
  v.metadata({ ref: 'InboundDomain' }),
)

export type InboundDomain = v.InferOutput<typeof InboundDomainSchema>

export const InboundAddDomainResponseSchema = InboundDomainSchema

export type InboundAddDomainResponse = v.InferOutput<typeof InboundAddDomainResponseSchema>

export const InboundAddRouteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('An existing inbound domain'),
          v.metadata({ examples: ['inbound.example.com'] }),
        ),
        pattern: v.pipe(
          v.string(),
          v.description('The search pattern that the mailbox name should match'),
          v.metadata({ examples: ['mailbox-*'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The webhook URL where the inbound messages will be published'),
          v.metadata({ examples: ['https://example.com/webhook-url'] }),
        ),
      }),
    ]),
    v.description('Request payload for adding a new mailbox route to an inbound domain'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          domain: 'inbound.example.com',
          pattern: 'mailbox-*',
          url: 'https://example.com/webhook-url',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'InboundAddRouteRequest' }),
)

export type InboundAddRouteRequest = v.InferOutput<typeof InboundAddRouteRequestSchema>

export const InboundRouteSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the route'),
        v.metadata({ examples: ['88.214614'] }),
      ),
      pattern: v.pipe(
        v.string(),
        v.description('The search pattern that the mailbox name should match'),
        v.metadata({ examples: ['mailbox-*'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The webhook URL where inbound messages will be published'),
        v.metadata({ examples: ['https://example.com/webhook-url'] }),
      ),
    }),
    v.description('Mailbox routing rule for inbound emails'),
    v.metadata({
      examples: [{ id: '88.214614', pattern: 'mailbox-*', url: 'https://example.com/webhook-url' }],
    }),
  ),
  v.metadata({ ref: 'InboundRoute' }),
)

export type InboundRoute = v.InferOutput<typeof InboundRouteSchema>

export const InboundAddRouteResponseSchema = InboundRouteSchema

export type InboundAddRouteResponse = v.InferOutput<typeof InboundAddRouteResponseSchema>

export const InboundCheckDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('A domain name for inbound email delivery'),
          v.metadata({ examples: ['inbound.example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for checking an inbound domain'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }] }),
  ),
  v.metadata({ ref: 'InboundCheckDomainRequest' }),
)

export type InboundCheckDomainRequest = v.InferOutput<typeof InboundCheckDomainRequestSchema>

export const InboundCheckDomainResponseSchema = InboundDomainSchema

export type InboundCheckDomainResponse = v.InferOutput<typeof InboundCheckDomainResponseSchema>

export const InboundDeleteDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('A domain name for inbound email delivery'),
          v.metadata({ examples: ['inbound.example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting an inbound domain'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }] }),
  ),
  v.metadata({ ref: 'InboundDeleteDomainRequest' }),
)

export type InboundDeleteDomainRequest = v.InferOutput<typeof InboundDeleteDomainRequestSchema>

export const InboundDeleteDomainResponseSchema = InboundDomainSchema

export type InboundDeleteDomainResponse = v.InferOutput<typeof InboundDeleteDomainResponseSchema>

export const InboundDeleteRouteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of an existing route'),
          v.metadata({ examples: ['88.214614'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting an existing inbound mailbox route'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '88.214614' }] }),
  ),
  v.metadata({ ref: 'InboundDeleteRouteRequest' }),
)

export type InboundDeleteRouteRequest = v.InferOutput<typeof InboundDeleteRouteRequestSchema>

export const InboundDeleteRouteResponseSchema = InboundRouteSchema

export type InboundDeleteRouteResponse = v.InferOutput<typeof InboundDeleteRouteResponseSchema>

export const InboundDomainsRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing inbound domains'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'InboundDomainsRequest' }),
)

export type InboundDomainsRequest = v.InferOutput<typeof InboundDomainsRequestSchema>

export const InboundDomainsResponseSchema = v.pipe(
  v.pipe(
    v.array(InboundDomainSchema),
    v.description('List of inbound domains associated with the account'),
  ),
  v.metadata({ ref: 'InboundDomainsResponse' }),
)

export type InboundDomainsResponse = v.InferOutput<typeof InboundDomainsResponseSchema>

export const InboundRoutesRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('The domain to check'),
          v.metadata({ examples: ['inbound.example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for listing mailbox routes for an inbound domain'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }] }),
  ),
  v.metadata({ ref: 'InboundRoutesRequest' }),
)

export type InboundRoutesRequest = v.InferOutput<typeof InboundRoutesRequestSchema>

export const InboundRoutesResponseSchema = v.pipe(
  v.pipe(
    v.array(InboundRouteSchema),
    v.description('List of mailbox routes for an inbound domain'),
  ),
  v.metadata({ ref: 'InboundRoutesResponse' }),
)

export type InboundRoutesResponse = v.InferOutput<typeof InboundRoutesResponseSchema>

export const InboundSendRawRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        raw_message: v.pipe(
          v.string(),
          v.description('The full MIME document of an email message'),
          v.metadata({
            examples: [
              'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
            ],
          }),
        ),
        to: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.string(), v.email()))),
            v.description(
              "Optionally define the recipients to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
            ),
            v.metadata({ examples: [['mailbox-123@inbound.example.com']] }),
          ),
        ),
        mail_from: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('The address specified in the MAIL FROM stage of the SMTP conversation'),
            v.metadata({ examples: ['sender@example.com'] }),
          ),
        ),
        helo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The hostname provided during HELO'),
            v.metadata({ examples: ['sender.example.com'] }),
          ),
        ),
        client_address: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("The remote host's IP address"),
            v.metadata({ examples: ['192.168.1.100'] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for sending a raw MIME document to the inbound hook'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          raw_message:
            'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
          to: ['mailbox-123@inbound.example.com'],
          mail_from: 'sender@example.com',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'InboundSendRawRequest' }),
)

export type InboundSendRawRequest = v.InferOutput<typeof InboundSendRawRequestSchema>

export const InboundSendRawResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.array(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('The email address that was processed'),
              v.metadata({ examples: ['mailbox-123@inbound.example.com'] }),
            ),
            pattern: v.pipe(
              v.string(),
              v.description('The route pattern that matched this email'),
              v.metadata({ examples: ['mailbox-*'] }),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The webhook URL where this message was sent'),
              v.metadata({ examples: ['https://example.com/webhook-url'] }),
            ),
          }),
        ),
        v.description('Array of processing results showing matched routes'),
        v.metadata({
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
      ),
      v.pipe(v.any(), v.description('Null when no recipients are processed or message is invalid')),
    ]),
    v.description('Response from processing raw MIME message'),
  ),
  v.metadata({ ref: 'InboundSendRawResponse' }),
)

export type InboundSendRawResponse = v.InferOutput<typeof InboundSendRawResponseSchema>

export const InboundUpdateRouteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of an existing mailbox route'),
          v.metadata({ examples: ['88.2144614'] }),
        ),
        pattern: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The search pattern that the mailbox name should match (null to leave unchanged)',
            ),
            v.metadata({ examples: ['*.*'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description(
              'The webhook URL where the inbound messages will be published (null to leave unchanged)',
            ),
            v.metadata({ examples: ['https://example.com/webhook-url'] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for updating an existing inbound mailbox route'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          id: '88.2144614',
          pattern: '*.*',
          url: 'https://example.com/webhook-url',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'InboundUpdateRouteRequest' }),
)

export type InboundUpdateRouteRequest = v.InferOutput<typeof InboundUpdateRouteRequestSchema>

export const InboundUpdateRouteResponseSchema = InboundRouteSchema

export type InboundUpdateRouteResponse = v.InferOutput<typeof InboundUpdateRouteResponseSchema>

export const MctemplatesInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        mc_template_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Mailchimp template ID'),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ]),
    v.description('Request payload for getting Mailchimp Transactional template information'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }] }),
  ),
  v.metadata({ ref: 'MctemplatesInfoRequest' }),
)

export type MctemplatesInfoRequest = v.InferOutput<typeof MctemplatesInfoRequestSchema>

export const MctemplatesMcTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      mc_template_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Mailchimp template ID'),
        v.metadata({ examples: [12345] }),
      ),
      mc_template_name: v.pipe(
        v.string(),
        v.description('Template name'),
        v.metadata({ examples: ['Welcome Email'] }),
      ),
      labels: v.pipe(
        v.array(v.string()),
        v.description('Array of labels (always empty for transactional templates)'),
        v.metadata({ examples: [[]] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Template HTML (draft version)'),
        v.metadata({ examples: ['<div>Welcome!</div>'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Default subject line'),
        v.metadata({ examples: ['Welcome to our service'] }),
      ),
      from_email: v.pipe(
        v.string(),
        v.description('Default sending address'),
        v.metadata({ examples: ['support@example.com'] }),
      ),
      from_name: v.pipe(
        v.string(),
        v.description('Default from name'),
        v.metadata({ examples: ['Support Team'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('Template text (draft version)'),
        v.metadata({ examples: ['Welcome to our service!'] }),
      ),
      publish_code: v.pipe(
        v.string(),
        v.description('Template HTML (published version)'),
        v.metadata({ examples: ['<div>Welcome!</div>'] }),
      ),
      publish_text: v.pipe(
        v.string(),
        v.description('Template text (published version)'),
        v.metadata({ examples: ['Welcome to our service!'] }),
      ),
      published_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time when template was published in UTC YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2025-08-29 18:47:40'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2025-08-29 18:47:40.26276'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2025-08-29 18:47:40.26277'] }),
      ),
      draft_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2025-08-29 18:47:40'] }),
      ),
      is_broken_template: v.pipe(
        v.boolean(),
        v.description('Whether template has rendering errors'),
        v.metadata({ examples: [false] }),
      ),
    }),
    v.description(
      'Mailchimp Transactional template information including content, metadata, and settings',
    ),
  ),
  v.metadata({ ref: 'MctemplatesMcTemplate' }),
)

export type MctemplatesMcTemplate = v.InferOutput<typeof MctemplatesMcTemplateSchema>

export const MctemplatesInfoResponseSchema = v.pipe(
  v.pipe(
    MctemplatesMcTemplateSchema,
    v.description('Mailchimp Transactional template information'),
  ),
  v.metadata({ ref: 'MctemplatesInfoResponse' }),
)

export type MctemplatesInfoResponse = v.InferOutput<typeof MctemplatesInfoResponseSchema>

export const MctemplatesListRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          search_query: v.pipe(
            v.nullable(v.string()),
            v.description('Optional search query to filter templates'),
          ),
        }),
      ),
    ]),
    v.description('Request payload for listing Mailchimp Transactional templates'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', search_query: 'welcome' }] }),
  ),
  v.metadata({ ref: 'MctemplatesListRequest' }),
)

export type MctemplatesListRequest = v.InferOutput<typeof MctemplatesListRequestSchema>

export const MctemplatesListResponseSchema = v.pipe(
  v.pipe(
    v.array(MctemplatesMcTemplateSchema),
    v.description('Array of Mailchimp Transactional templates'),
  ),
  v.metadata({ ref: 'MctemplatesListResponse' }),
)

export type MctemplatesListResponse = v.InferOutput<typeof MctemplatesListResponseSchema>

export const MctemplatesRenderRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        mc_template_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Mailchimp template ID'),
          v.metadata({ examples: [12345] }),
        ),
        mc_template_version: v.pipe(
          v.optional(v.picklist(['published', 'draft']), 'published'),
          v.description('The template version to render - "published" or "draft"'),
          v.metadata({ examples: ['published'] }),
        ),
        merge_vars: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('Variable name'),
                      v.metadata({ examples: ['FIRSTNAME'] }),
                    ),
                    content: v.pipe(
                      v.string(),
                      v.description('Variable value'),
                      v.metadata({ examples: ['John'] }),
                    ),
                  }),
                ),
              ),
            ),
            v.description('Optional merge variables to inject into the template'),
          ),
        ),
      }),
    ]),
    v.description('Request payload for rendering a Mailchimp Transactional template'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          mc_template_id: 12345,
          mc_template_version: 'published',
          merge_vars: [{ name: 'FIRSTNAME', content: 'John' }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MctemplatesRenderRequest' }),
)

export type MctemplatesRenderRequest = v.InferOutput<typeof MctemplatesRenderRequestSchema>

export const MctemplatesRenderResponseSchema = v.pipe(
  v.pipe(
    v.object({
      html: v.pipe(
        v.string(),
        v.description('Rendered HTML with merge variables applied'),
        v.metadata({ examples: ['<div>Welcome, John!</div>'] }),
      ),
    }),
    v.description('Rendered Mailchimp Transactional template with merge variables applied'),
  ),
  v.metadata({ ref: 'MctemplatesRenderResponse' }),
)

export type MctemplatesRenderResponse = v.InferOutput<typeof MctemplatesRenderResponseSchema>

export const MctemplatesTimeSeriesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails sent during the hour'),
      ),
      hard_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails that hard bounced during the hour'),
      ),
      soft_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails that soft bounced during the hour'),
      ),
      rejects: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails rejected during the hour'),
      ),
      complaints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of spam complaints received during the hour'),
      ),
      unsubs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unsubscribe requests received during the hour'),
      ),
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails opened during the hour'),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unique opens generated by messages sent during the hour'),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of tracked URLs clicked during the hour'),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unique clicks generated by messages sent during the hour'),
      ),
      time: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        v.description('The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2025-08-29 15:00:00'] }),
      ),
    }),
    v.description(
      'Hourly statistics for a Mailchimp Transactional template in a specific time period',
    ),
  ),
  v.metadata({ ref: 'MctemplatesTimeSeries' }),
)

export type MctemplatesTimeSeries = v.InferOutput<typeof MctemplatesTimeSeriesSchema>

export const MctemplatesTimeSeriesRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        mc_template_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Mailchimp template ID'),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ]),
    v.description('Request payload for getting Mailchimp Transactional template time series data'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }] }),
  ),
  v.metadata({ ref: 'MctemplatesTimeSeriesRequest' }),
)

export type MctemplatesTimeSeriesRequest = v.InferOutput<typeof MctemplatesTimeSeriesRequestSchema>

export const MctemplatesTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.array(MctemplatesTimeSeriesSchema),
    v.description(
      'Array of hourly stats for the last 30 days for a Mailchimp Transactional template',
    ),
  ),
  v.metadata({ ref: 'MctemplatesTimeSeriesResponse' }),
)

export type MctemplatesTimeSeriesResponse = v.InferOutput<
  typeof MctemplatesTimeSeriesResponseSchema
>

export const MessagesCancelScheduledRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
          ),
          v.metadata({ examples: ['I_dtFt2ZNPW5QD9-FaDU1A'] }),
        ),
      }),
    ]),
    v.description('Request body for messages/cancel-scheduled'),
  ),
  v.metadata({ ref: 'MessagesCancelScheduledRequest' }),
)

export type MessagesCancelScheduledRequest = v.InferOutput<
  typeof MessagesCancelScheduledRequestSchema
>

export const MessagesScheduledSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('The message unique identifier')),
      created_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        v.description('When the message was created'),
        v.metadata({ examples: ['2025-08-29 18:47:42'] }),
      ),
      send_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        v.description('When the message is scheduled to be sent'),
        v.metadata({ examples: ['2025-09-05 18:47:41'] }),
      ),
      from_email: v.pipe(v.pipe(v.string(), v.email()), v.description('The sender email address')),
      to: v.pipe(v.pipe(v.string(), v.email()), v.description('The recipient email address')),
      subject: v.pipe(v.string(), v.description('The message subject')),
    }),
    v.description('Information about a scheduled message'),
  ),
  v.metadata({ ref: 'MessagesScheduled' }),
)

export type MessagesScheduled = v.InferOutput<typeof MessagesScheduledSchema>

export const MessagesCancelScheduledResponseSchema = MessagesScheduledSchema

export type MessagesCancelScheduledResponse = v.InferOutput<
  typeof MessagesCancelScheduledResponseSchema
>

export const MessagesClickDetailSchema = v.pipe(
  v.pipe(
    v.object({
      ts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp when the click occurred'),
      ),
      url: v.pipe(v.string(), v.description('The URL that was clicked')),
      ip: v.pipe(v.string(), v.description('IP address of the clicker')),
      location: v.pipe(v.string(), v.description('Geographic location of the clicker')),
      ua: v.pipe(v.string(), v.description('User agent of the clicker')),
    }),
    v.description('Details about a message click event'),
  ),
  v.metadata({ ref: 'MessagesClickDetail' }),
)

export type MessagesClickDetail = v.InferOutput<typeof MessagesClickDetailSchema>

export const MessagesContentRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
          ),
          v.metadata({ examples: ['abc123abc123abc123abc123abc123'] }),
        ),
      }),
    ]),
    v.description('Request body for messages/content'),
  ),
  v.metadata({ ref: 'MessagesContentRequest' }),
)

export type MessagesContentRequest = v.InferOutput<typeof MessagesContentRequestSchema>

export const MessagesMessageBaseSchema = v.pipe(
  v.pipe(
    v.object({
      ts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp when the message was sent'),
      ),
      _id: v.pipe(v.string(), v.description("The message's unique id")),
      tags: v.pipe(v.array(v.string()), v.description('List of tags associated with the message')),
    }),
    v.description('Core message information returned by Mandrill API'),
  ),
  v.metadata({ ref: 'MessagesMessageBase' }),
)

export type MessagesMessageBase = v.InferOutput<typeof MessagesMessageBaseSchema>

export const MessagesEmailContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessagesMessageBaseSchema,
      v.object({
        from_email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The sender email address'),
        ),
        from_name: v.optional(v.pipe(v.nullable(v.string()), v.description('The sender name'))),
        subject: v.pipe(v.string(), v.description('The message subject')),
        to: v.pipe(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('The recipient email address'),
            ),
            name: v.optional(v.pipe(v.string(), v.description('The recipient name'))),
          }),
          v.description('The recipient information'),
        ),
        headers: v.pipe(v.record(v.string(), v.string()), v.description('The message headers')),
        text: v.pipe(v.string(), v.description('The text content of the message')),
        html: v.pipe(v.string(), v.description('The full HTML content of the message')),
        attachments: v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The attachment filename')),
              type: v.pipe(v.string(), v.description('The MIME type of the attachment')),
              content: v.pipe(v.string(), v.description('The attachment content')),
            }),
          ),
          v.description('List of attachments'),
        ),
      }),
    ]),
    v.description('The parsed content of a message'),
  ),
  v.metadata({ ref: 'MessagesEmailContent' }),
)

export type MessagesEmailContent = v.InferOutput<typeof MessagesEmailContentSchema>

export const MessagesSmsContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessagesMessageBaseSchema,
      v.object({
        channel: v.pipe(
          v.literal('sms'),
          v.description('The channel type for this message'),
          v.metadata({ examples: ['sms'] }),
        ),
        to: v.pipe(
          v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
          v.description('The recipient phone number'),
          v.metadata({ examples: ['+10000000000'] }),
        ),
        from: v.pipe(
          v.string(),
          v.description('The SMS sender identifier'),
          v.metadata({ examples: [''] }),
        ),
        text: v.pipe(v.string(), v.description('The SMS message text content')),
        state: v.pipe(
          v.picklist(['sent', 'bounced', 'rejected', 'queued', 'scheduled', 'canceled']),
          v.description('Sending status of this message'),
          v.metadata({ examples: ['canceled'] }),
        ),
      }),
    ]),
    v.description('The content of an SMS message'),
  ),
  v.metadata({ ref: 'MessagesSmsContent' }),
)

export type MessagesSmsContent = v.InferOutput<typeof MessagesSmsContentSchema>

export const MessagesContentResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(MessagesEmailContentSchema, v.description('Email message content')),
      v.pipe(MessagesSmsContentSchema, v.description('SMS message content')),
    ]),
    v.description('The content of the message (email or SMS)'),
  ),
  v.metadata({ ref: 'MessagesContentResponse' }),
)

export type MessagesContentResponse = v.InferOutput<typeof MessagesContentResponseSchema>

export const MessagesEmailDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      sender: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The sender email address'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      template: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Template used if applicable')),
      ),
      mc_template: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Mailchimp template used if applicable')),
      ),
      subject: v.pipe(v.string(), v.description('The message subject')),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The recipient email address'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    }),
    v.description('Details for an email'),
  ),
  v.metadata({ ref: 'MessagesEmailDetails' }),
)

export type MessagesEmailDetails = v.InferOutput<typeof MessagesEmailDetailsSchema>

export const MessagesOpenDetailSchema = v.pipe(
  v.pipe(
    v.object({
      ts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp when the open occurred'),
      ),
      ip: v.pipe(v.string(), v.description('IP address of the opener')),
      location: v.pipe(v.string(), v.description('Geographic location of the opener')),
      ua: v.pipe(v.string(), v.description('User agent of the opener')),
    }),
    v.description('Details about a message open event'),
  ),
  v.metadata({ ref: 'MessagesOpenDetail' }),
)

export type MessagesOpenDetail = v.InferOutput<typeof MessagesOpenDetailSchema>

export const MessagesTrackingFieldsSchema = v.pipe(
  v.pipe(
    v.object({
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of times the message has been opened'),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of times links in the message have been clicked'),
      ),
      opens_detail: v.pipe(
        v.array(MessagesOpenDetailSchema),
        v.description('Details about opens, if captured'),
      ),
      clicks_detail: v.pipe(
        v.array(MessagesClickDetailSchema),
        v.description('Details about clicks, if captured'),
      ),
      state: v.pipe(
        v.picklist(['sent', 'bounced', 'rejected', 'queued', 'scheduled', 'canceled']),
        v.description('Sending status of this message'),
      ),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description('Any custom metadata provided when the message was sent'),
        ),
      ),
    }),
    v.description('Fields for tracking activity of a message'),
  ),
  v.metadata({ ref: 'MessagesTrackingFields' }),
)

export type MessagesTrackingFields = v.InferOutput<typeof MessagesTrackingFieldsSchema>

export const MessagesSmtpEventSchema = v.pipe(
  v.pipe(
    v.object({
      ts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp when the event occurred'),
      ),
      type: v.pipe(
        v.picklist(['sent', 'bounced', 'rejected', 'delivered']),
        v.description('The type of SMTP event'),
      ),
      diag: v.pipe(
        v.string(),
        v.description("The SMTP response from the recipient's server or internal diagnostic"),
      ),
      source_ip: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('The IP address that sent the message'),
      ),
      destination_ip: v.pipe(
        v.string(),
        v.description(
          "The IP address of the recipient's server (empty string for internal processing)",
        ),
        v.metadata({ examples: ['198.2.132.48'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The size of the message in bytes'),
      ),
    }),
    v.description('Details about an SMTP event'),
  ),
  v.metadata({ ref: 'MessagesSmtpEvent' }),
)

export type MessagesSmtpEvent = v.InferOutput<typeof MessagesSmtpEventSchema>

export const MessagesEmailInfoSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessagesMessageBaseSchema,
      MessagesEmailDetailsSchema,
      MessagesTrackingFieldsSchema,
      v.object({
        smtp_events: v.pipe(
          v.array(MessagesSmtpEventSchema),
          v.description('SMTP events related to the message'),
        ),
        diag: v.pipe(
          v.nullable(v.string()),
          v.description('Diagnostic information about why the message was rejected'),
        ),
        subaccount: v.pipe(
          v.nullable(v.string()),
          v.description('The subaccount used to send the message'),
        ),
        resends: v.pipe(v.array(v.object({})), v.description('Array of resend attempts')),
        reject: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                reason: v.pipe(v.string(), v.description('The reason for rejection')),
                last_event_at: v.pipe(v.string(), v.description('When the rejection occurred')),
              }),
            ),
          ),
          v.description('Rejection details if message was rejected'),
        ),
        bounce_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of bounce/rejection reason (only present for rejected messages)',
            ),
          ),
        ),
      }),
    ]),
    v.description('Detailed information about a sent email message'),
  ),
  v.metadata({ ref: 'MessagesEmailInfo' }),
)

export type MessagesEmailInfo = v.InferOutput<typeof MessagesEmailInfoSchema>

export const MessagesInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
          ),
          v.metadata({ examples: ['abc123abc123abc123abc123abc123'] }),
        ),
      }),
    ]),
    v.description('Request body for messages/info'),
  ),
  v.metadata({ ref: 'MessagesInfoRequest' }),
)

export type MessagesInfoRequest = v.InferOutput<typeof MessagesInfoRequestSchema>

export const MessagesSmsEventSchema = v.pipe(
  v.pipe(
    v.object({
      ts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp when the event occurred'),
        v.metadata({ examples: [1757080445] }),
      ),
      state: v.pipe(
        v.picklist(['sent', 'delivered', 'failed', 'canceled']),
        v.description('The state of the SMS event'),
        v.metadata({ examples: ['canceled'] }),
      ),
      sub_state: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Additional state details'),
          v.metadata({ examples: ['NOT_SUBSCRIBED'] }),
        ),
      ),
    }),
    v.description('Details about an SMS event'),
  ),
  v.metadata({ ref: 'MessagesSmsEvent' }),
)

export type MessagesSmsEvent = v.InferOutput<typeof MessagesSmsEventSchema>

export const MessagesSmsInfoSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessagesMessageBaseSchema,
      MessagesTrackingFieldsSchema,
      v.object({
        channel: v.pipe(
          v.literal('sms'),
          v.description('The channel type for this message'),
          v.metadata({ examples: ['sms'] }),
        ),
        to: v.pipe(
          v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
          v.description('The recipient phone number'),
          v.metadata({ examples: ['+10000000000'] }),
        ),
        from: v.pipe(
          v.string(),
          v.description('The SMS sender identifier'),
          v.metadata({ examples: [''] }),
        ),
        text: v.pipe(v.string(), v.description('The SMS message text content')),
        consent: v.pipe(
          v.picklist(['onetime', 'recurring', 'recurring-no-confirm']),
          v.description('The consent type for this SMS'),
          v.metadata({ examples: ['onetime'] }),
        ),
        sms_events: v.pipe(
          v.array(MessagesSmsEventSchema),
          v.description('SMS events related to the message'),
        ),
        subaccount: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The subaccount used to send the message')),
        ),
        reject: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  reason: v.pipe(v.string(), v.description('The reason for rejection')),
                  last_event_at: v.pipe(v.string(), v.description('When the rejection occurred')),
                }),
              ),
            ),
            v.description('Rejection details if message was rejected'),
          ),
        ),
      }),
    ]),
    v.description('Detailed information about a sent SMS message'),
  ),
  v.metadata({ ref: 'MessagesSmsInfo' }),
)

export type MessagesSmsInfo = v.InferOutput<typeof MessagesSmsInfoSchema>

export const MessagesInfoResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(MessagesEmailInfoSchema, v.description('Email message information')),
      v.pipe(MessagesSmsInfoSchema, v.description('SMS message information')),
    ]),
    v.description('Information about the message (email or SMS)'),
  ),
  v.metadata({ ref: 'MessagesInfoResponse' }),
)

export type MessagesInfoResponse = v.InferOutput<typeof MessagesInfoResponseSchema>

export const MessagesListScheduledRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.object({
          to: v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('an optional recipient address to restrict results to'),
            v.metadata({ examples: ['test.recipient@example.com'] }),
          ),
        }),
      ),
    ]),
    v.description('Request body for messages/list-scheduled'),
  ),
  v.metadata({ ref: 'MessagesListScheduledRequest' }),
)

export type MessagesListScheduledRequest = v.InferOutput<typeof MessagesListScheduledRequestSchema>

export const MessagesListScheduledResponseSchema = v.pipe(
  v.pipe(v.array(MessagesScheduledSchema), v.description('Array of scheduled messages')),
  v.metadata({ ref: 'MessagesListScheduledResponse' }),
)

export type MessagesListScheduledResponse = v.InferOutput<
  typeof MessagesListScheduledResponseSchema
>

export const MessagesParseRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        raw_message: v.pipe(
          v.string(),
          v.description('the full MIME document of an email message'),
          v.metadata({
            examples: [
              'From: sender@example.com\\nTo: recipient.email@example.com\\nSubject: Some Subject\\n\\nSome content.',
            ],
          }),
        ),
      }),
    ]),
    v.description('Request body for messages/parse'),
  ),
  v.metadata({ ref: 'MessagesParseRequest' }),
)

export type MessagesParseRequest = v.InferOutput<typeof MessagesParseRequestSchema>

export const MessagesParseResponseSchema = v.pipe(
  v.pipe(
    v.object({
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The parsed message headers'),
      ),
      text: v.pipe(v.string(), v.description('The text content of the message')),
      text_flowed: v.pipe(
        v.boolean(),
        v.description('Whether the text content uses format=flowed'),
      ),
      attachments: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.description('The attachment filename')),
              type: v.pipe(v.string(), v.description('The MIME type of the attachment')),
              content: v.pipe(v.string(), v.description('The attachment content')),
              binary: v.pipe(v.boolean(), v.description('Whether the attachment is binary')),
            }),
          ),
        ),
        v.description('List of parsed attachments'),
      ),
      from_email: v.pipe(v.pipe(v.string(), v.email()), v.description('The sender email address')),
      from_name: v.pipe(v.string(), v.description('The sender name')),
      html: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The HTML content if present')),
      ),
      to: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('The recipient email address'),
                ),
                name: v.pipe(v.nullable(v.string()), v.description('The recipient name')),
              }),
            ),
          ),
          v.description('List of recipients'),
        ),
      ),
      subject: v.optional(v.pipe(v.nullable(v.string()), v.description('The message subject'))),
    }),
    v.description('The parsed components of a raw MIME message'),
  ),
  v.metadata({ ref: 'MessagesParseResponse' }),
)

export type MessagesParseResponse = v.InferOutput<typeof MessagesParseResponseSchema>

export const MessagesRequestComponentSchema = v.pipe(
  v.pipe(
    v.object({
      html: v.optional(
        v.pipe(v.nullable(v.string()), v.description('the full HTML content to be sent')),
      ),
      text: v.optional(
        v.pipe(v.nullable(v.string()), v.description('optional full text content to be sent')),
      ),
      subject: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(998))),
          v.description('the message subject'),
        ),
      ),
      from_email: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description('the sender email address'),
          v.metadata({ examples: ['message.from@example.com'] }),
        ),
      ),
      from_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('optional from name to be used'),
          v.metadata({ examples: ['Example Name'] }),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.array(
            v.object({
              email: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('The email address of the recipient'),
                  v.metadata({ examples: ['to.email@example.com'] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The optional display name to use for the recipient'),
                  v.metadata({ examples: ['Recipient Name'] }),
                ),
              ),
              type: v.pipe(
                v.optional(v.nullable(v.picklist(['to', 'cc', 'bcc'])), 'to'),
                v.description(
                  'the header type to use for the recipient, defaults to "to" if not provided Possible values: "to", "cc", or "bcc".',
                ),
              ),
            }),
          ),
          v.description('an array of recipient information.'),
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.object({}),
          v.description('optional extra headers to add to the message (most headers are allowed)'),
        ),
      ),
      important: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'whether or not this message is important, and should be delivered ahead of non-important messages',
          ),
        ),
      ),
      track_opens: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('whether or not to turn on open tracking for the message'),
        ),
      ),
      track_clicks: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('whether or not to turn on click tracking for the message'),
        ),
      ),
      auto_text: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'whether or not to automatically generate a text part for messages that are not given text',
          ),
        ),
      ),
      auto_html: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'whether or not to automatically generate an HTML part for messages that are not given HTML',
          ),
        ),
      ),
      inline_css: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'whether or not to automatically inline all CSS styles provided in the message HTML - only for HTML documents less than 256KB in size',
          ),
        ),
      ),
      url_strip_qs: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'whether or not to strip the query string from URLs when aggregating tracked URL data',
          ),
        ),
      ),
      preserve_recipients: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('whether or not to expose all recipients in to "To" header for each email'),
        ),
      ),
      view_content_link: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('set to false to remove content logging for sensitive emails'),
        ),
      ),
      bcc_address: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description("an optional address to receive an exact copy of each recipient's email"),
        ),
      ),
      tracking_domain: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'a custom domain to use for tracking opens and clicks instead of mandrillapp.com',
          ),
        ),
      ),
      signing_domain: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'a custom domain to use for SPF/DKIM signing instead of mandrill (for "via" or "on behalf of" in email clients)',
          ),
        ),
      ),
      return_path_domain: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("a custom domain to use for the messages's return-path"),
        ),
      ),
      merge: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
          ),
        ),
      ),
      merge_language: v.pipe(
        v.optional(v.nullable(v.picklist(['mailchimp', 'handlebars'])), 'mailchimp'),
        v.description(
          'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
        ),
      ),
      global_merge_vars: v.optional(
        v.pipe(
          v.array(MergeVarSchema),
          v.description(
            'global merge variables to use for all recipients. You can override these per recipient.',
          ),
        ),
      ),
      merge_vars: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                rcpt: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the recipient'),
                  v.metadata({ examples: ['recipient.email@example.com'] }),
                ),
                vars: v.pipe(
                  v.array(MergeVarSchema),
                  v.description('Recipient-specific merge variables'),
                ),
              }),
            ),
          ),
          v.description(
            'per-recipient merge variables, which override global merge variables with the same name.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'an array of string to tag the message with. Stats are accumulated using tags, though we only store the first 100 we see, so this should not be unique or change frequently. Tags should be 50 characters or less. Any tags starting with an underscore are reserved for internal use and will cause errors.',
          ),
        ),
      ),
      subaccount: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'the unique id of a subaccount for this message - must already exist or will fail with an error',
          ),
        ),
      ),
      google_analytics_domains: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'an array of strings indicating for which any matching URLs will automatically have Google Analytics parameters appended to their query string automatically.',
          ),
        ),
      ),
      google_analytics_campaign: v.optional(
        v.pipe(
          v.union([v.array(v.string()), v.string()]),
          v.description(
            "optional string indicating the value to set for the utm_campaign tracking parameter. If this isn't provided the email's from address will be used instead.",
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'metadata an associative array of user metadata. Mandrill will store this metadata and make it available for retrieval. In addition, you can select up to 10 metadata fields to index and make searchable using the Mandrill search api.',
          ),
          v.metadata({ examples: [{ website: 'www.example.com' }] }),
        ),
      ),
      recipient_metadata: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                rcpt: v.pipe(v.string(), v.metadata({ examples: ['recipient.email@example.com'] })),
                values: v.pipe(v.object({}), v.metadata({ examples: [{ user_id: 123456 }] })),
              }),
            ),
          ),
          v.description(
            'Per-recipient metadata that will override the global values specified in the metadata parameter.',
          ),
        ),
      ),
      attachments: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description('the MIME type of the attachment'),
                  v.metadata({ examples: ['text/plain'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('the file name of the attachment'),
                  v.metadata({ examples: ['myfile.txt'] }),
                ),
                content: v.pipe(
                  v.string(),
                  v.description('the content of the attachment as a base64-encoded string'),
                ),
              }),
            ),
          ),
          v.description('an array of supported attachments to add to the message'),
        ),
      ),
      images: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description('the MIME type of the image - must start with "image/"'),
                  v.metadata({ examples: ['image/png'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'the content ID of the image - used <img src="cid:THIS_VALUE"> to reference the image in your HTML content',
                  ),
                ),
                content: v.pipe(
                  v.string(),
                  v.description('the content of the image as a base64-encoded string'),
                ),
              }),
            ),
          ),
          v.description('an array of embedded images to add to the message'),
        ),
      ),
    }),
    v.description('Mandrill message payload for transactional email'),
  ),
  v.metadata({ ref: 'MessagesRequestComponent' }),
)

export type MessagesRequestComponent = v.InferOutput<typeof MessagesRequestComponentSchema>

export const MessagesRescheduleRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
          ),
          v.metadata({ examples: ['I_dtFt2ZNPW5QD9-FaDU1A'] }),
        ),
        send_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "the new UTC timestamp when the message should sent. Mandrill can't time travel, so if you specify a time in past the message will be sent immediately",
          ),
          v.metadata({ examples: ['2020-06-01 08:15:01'] }),
        ),
      }),
    ]),
    v.description('Request body for messages/reschedule'),
  ),
  v.metadata({ ref: 'MessagesRescheduleRequest' }),
)

export type MessagesRescheduleRequest = v.InferOutput<typeof MessagesRescheduleRequestSchema>

export const MessagesRescheduleResponseSchema = MessagesScheduledSchema

export type MessagesRescheduleResponse = v.InferOutput<typeof MessagesRescheduleResponseSchema>

export const MessagesSearchRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.object({
          query: v.pipe(
            v.string(),
            v.description('search terms to find matching messages'),
            v.metadata({ examples: ['*'] }),
          ),
          date_from: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('start date'),
          ),
          date_to: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('end date'),
          ),
          tags: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('an array of tag names to narrow the search to'),
          ),
          senders: v.pipe(
            v.nullable(v.array(v.pipe(v.string(), v.email()))),
            v.description('an array of sender addresses to narrow the search to'),
          ),
          api_keys: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('an array of API keys to narrow the search to'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description(
              'the maximum number of results to return, defaults to 100, upper limit of 1000',
            ),
            v.metadata({ examples: [100] }),
          ),
        }),
      ),
    ]),
    v.description('Request body for messages/search'),
  ),
  v.metadata({ ref: 'MessagesSearchRequest' }),
)

export type MessagesSearchRequest = v.InferOutput<typeof MessagesSearchRequestSchema>

export const MessagesSearchResponseSchema = v.pipe(
  v.pipe(
    v.array(
      v.union([
        v.pipe(MessagesEmailInfoSchema, v.description('Email message search result')),
        v.pipe(MessagesSmsInfoSchema, v.description('SMS message search result')),
      ]),
    ),
    v.description(
      'Array of messages matching the search query (can include both email and SMS messages)',
    ),
  ),
  v.metadata({ ref: 'MessagesSearchResponse' }),
)

export type MessagesSearchResponse = v.InferOutput<typeof MessagesSearchResponseSchema>

export const MessagesSearchTimeSeriesSchema = v.pipe(
  v.pipe(
    v.object({
      time: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        v.description('The hour that the statistic occurred'),
        v.metadata({ examples: ['2025-08-29 18:00:00'] }),
      ),
      sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails sent during the time period'),
      ),
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails opened during the time period'),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of clicks during the time period'),
      ),
      hard_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of hard bounces during the time period'),
      ),
      soft_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of soft bounces during the time period'),
      ),
      rejects: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails rejected during the time period'),
      ),
      complaints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of spam complaints during the time period'),
      ),
      unsubs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of unsubscribes during the time period'),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of unique opens during the time period'),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of unique clicks during the time period'),
      ),
    }),
    v.description('Time series data point for message search results'),
  ),
  v.metadata({ ref: 'MessagesSearchTimeSeries' }),
)

export type MessagesSearchTimeSeries = v.InferOutput<typeof MessagesSearchTimeSeriesSchema>

export const MessagesSearchTimeSeriesRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.object({
          query: v.pipe(
            v.string(),
            v.description('the search terms to find matching messages for'),
            v.metadata({ examples: ['email:gmail.com'] }),
          ),
          date_from: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('start date'),
            v.metadata({ examples: ['2013-01-01'] }),
          ),
          date_to: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('end date'),
            v.metadata({ examples: ['2013-01-02'] }),
          ),
          tags: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'an array of tag names to narrow the search to, will return messages that contain ANY of the tags',
            ),
            v.metadata({ examples: [['password-reset', 'welcome']] }),
          ),
          senders: v.pipe(
            v.nullable(v.array(v.pipe(v.string(), v.email()))),
            v.description(
              'an array of sender addresses to narrow the search to, will return messages sent by ANY of the senders',
            ),
            v.metadata({ examples: [['sender@example.com']] }),
          ),
        }),
      ),
    ]),
    v.description('Request body for messages/search-time-series'),
  ),
  v.metadata({ ref: 'MessagesSearchTimeSeriesRequest' }),
)

export type MessagesSearchTimeSeriesRequest = v.InferOutput<
  typeof MessagesSearchTimeSeriesRequestSchema
>

export const MessagesSearchTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.array(MessagesSearchTimeSeriesSchema),
    v.description('Array of hourly message stats matching the search query'),
  ),
  v.metadata({ ref: 'MessagesSearchTimeSeriesResponse' }),
)

export type MessagesSearchTimeSeriesResponse = v.InferOutput<
  typeof MessagesSearchTimeSeriesResponseSchema
>

export const MessagesSendMcTemplateRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        mc_template_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("the Mailchimp Transactional template ID from the user's account"),
          v.metadata({ examples: [12345] }),
        ),
        mc_template_version: v.optional(
          v.pipe(
            v.picklist(['draft', 'published']),
            v.description(
              'which version of the template to use - "draft" for draft content or "published" for published content. Defaults to "published". Note: requesting "published" when the template has not been published will return a 404 error.',
            ),
            v.metadata({ examples: ['published'] }),
          ),
        ),
        message: v.pipe(
          MessagesRequestComponentSchema,
          v.description('the other information on the message to send - same as /messages/send'),
        ),
        async: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
            ),
          ),
        ),
        ip_pool: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
            ),
          ),
        ),
        send_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
            ),
          ),
        ),
      }),
    ]),
    v.description('Request body for messages/send-mc-template'),
  ),
  v.metadata({ ref: 'MessagesSendMcTemplateRequest' }),
)

export type MessagesSendMcTemplateRequest = v.InferOutput<
  typeof MessagesSendMcTemplateRequestSchema
>

export const MessagesSendResultSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address of the recipient'),
        v.metadata({ examples: ['recipient.email@example.com'] }),
      ),
      status: v.pipe(
        v.picklist(['sent', 'queued', 'scheduled', 'rejected', 'invalid']),
        v.description('The sending status of the recipient'),
      ),
      reject_reason: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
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
            ]),
          ),
          v.description('The reason for the rejection if the recipient status is rejected'),
          v.metadata({ examples: [null] }),
        ),
      ),
      queued_reason: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'attachments',
              'multiple-recipients',
              'free-trial-sends-exhausted',
              'hourly-quota-exhausted',
              'monthly-limit-reached',
              'sending-paused',
              'sending-suspended',
              'account-suspended',
              'sending-backlogged',
            ]),
          ),
          v.description('The reason for the queuing if the recipient status is queued'),
          v.metadata({ examples: [null] }),
        ),
      ),
      _id: v.pipe(v.string(), v.description("The message's unique id")),
    }),
    v.description('The sending results for a single recipient'),
  ),
  v.metadata({ ref: 'MessagesSendResult' }),
)

export type MessagesSendResult = v.InferOutput<typeof MessagesSendResultSchema>

export const MessagesSendResponseSchema = v.pipe(
  v.pipe(
    v.array(MessagesSendResultSchema),
    v.description('Array of send results, one per recipient'),
  ),
  v.metadata({ ref: 'MessagesSendResponse' }),
)

export type MessagesSendResponse = v.InferOutput<typeof MessagesSendResponseSchema>

export const MessagesSendMcTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendMcTemplateResponse = v.InferOutput<
  typeof MessagesSendMcTemplateResponseSchema
>

export const MessagesSendRawRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        raw_message: v.pipe(
          v.string(),
          v.description('the full MIME document of an email message'),
        ),
        from_email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description(
              "optionally define the sender address - otherwise we'll use the address found in the provided headers",
            ),
          ),
        ),
        from_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('optionally define the sender alias')),
        ),
        to: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              "optionally define the recipient to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
            ),
            v.metadata({ examples: [['recipient.email@example.com']] }),
          ),
        ),
        async: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
            ),
          ),
        ),
        ip_pool: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
            ),
          ),
        ),
        send_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
            ),
          ),
        ),
        return_path_domain: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("a custom domain to use for the messages' return-path"),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    ]),
    v.description('Request body for messages/send-raw'),
  ),
  v.metadata({ ref: 'MessagesSendRawRequest' }),
)

export type MessagesSendRawRequest = v.InferOutput<typeof MessagesSendRawRequestSchema>

export const MessagesSendRawResponseSchema = MessagesSendResponseSchema

export type MessagesSendRawResponse = v.InferOutput<typeof MessagesSendRawResponseSchema>

export const MessagesSendRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        message: v.pipe(
          MessagesRequestComponentSchema,
          v.description('the information on the message to send'),
        ),
        async: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
            ),
          ),
        ),
        ip_pool: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
            ),
          ),
        ),
        send_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
            ),
          ),
        ),
      }),
    ]),
    v.description('Request body for messages/send'),
  ),
  v.metadata({ ref: 'MessagesSendRequest' }),
)

export type MessagesSendRequest = v.InferOutput<typeof MessagesSendRequestSchema>

export const MessagesSendSmsRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        message: v.object({
          sms: v.object({
            text: v.pipe(
              v.string(),
              v.description('The SMS message content to be sent.'),
              v.metadata({ examples: ['Hello from Mandrill SMS!'] }),
            ),
            to: v.pipe(
              v.array(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
              v.description('The phone numbers to send the SMS to.'),
              v.metadata({ examples: [['+10000000000', '+10000000001']] }),
            ),
            from: v.pipe(
              v.string(),
              v.description('The phone number to send the SMS from.'),
              v.metadata({ examples: ['+10000000000'] }),
            ),
            consent: v.pipe(
              v.picklist(['onetime', 'recurring', 'recurring-no-confirm']),
              v.description('The consent type for this SMS'),
              v.metadata({ examples: ['onetime'] }),
            ),
            track_clicks: v.optional(
              v.pipe(
                v.boolean(),
                v.description('whether or not to turn on click tracking for the message'),
              ),
            ),
          }),
          merge: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
              ),
            ),
          ),
          merge_language: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
              ),
            ),
          ),
          global_merge_vars: v.optional(
            v.pipe(
              v.array(MergeVarSchema),
              v.description(
                'global merge variables to use for all recipients. You can override these per recipient.',
              ),
            ),
          ),
          merge_vars: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    rcpt: v.pipe(
                      v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                      v.description('Phone number of the recipient'),
                      v.metadata({ examples: ['+11234567890'] }),
                    ),
                    vars: v.pipe(
                      v.array(MergeVarSchema),
                      v.description('Recipient-specific merge variables'),
                    ),
                  }),
                ),
              ),
              v.description(
                'per-recipient merge variables, which override global merge variables with the same name.',
              ),
            ),
          ),
        }),
        async: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send-sms will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
            ),
          ),
        ),
      }),
    ]),
    v.description('Request body for messages/send-sms'),
  ),
  v.metadata({ ref: 'MessagesSendSmsRequest' }),
)

export type MessagesSendSmsRequest = v.InferOutput<typeof MessagesSendSmsRequestSchema>

export const MessagesSmsMessageSchema = v.pipe(
  v.pipe(
    v.object({
      to: v.pipe(
        v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
        v.description('The phone number of the recipient'),
        v.metadata({ examples: ['+10000000000'] }),
      ),
      from: v.pipe(
        v.string(),
        v.description('The phone number of the sender'),
        v.metadata({ examples: ['+10000000000'] }),
      ),
      status: v.pipe(
        v.picklist(['sent', 'queued', 'scheduled', 'rejected', 'invalid']),
        v.description('The sending status of the recipient'),
        v.metadata({ examples: ['sent'] }),
      ),
      reject_reason: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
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
            ]),
          ),
          v.description('The reason for the rejection if the recipient status is rejected'),
          v.metadata({ examples: [null] }),
        ),
      ),
      queue_reason: v.optional(
        v.pipe(
          v.nullable(v.picklist(['async requested by user', 'multiple recipients'])),
          v.description('The reason for the queuing if the recipient status is queued'),
          v.metadata({ examples: [null] }),
        ),
      ),
      _id: v.pipe(
        v.string(),
        v.description("The message's unique id"),
        v.metadata({ examples: ['d451905551f64e279440e833d25b7ff0'] }),
      ),
    }),
    v.description('The sending results for a single SMS recipient'),
  ),
  v.metadata({ ref: 'MessagesSmsMessage' }),
)

export type MessagesSmsMessage = v.InferOutput<typeof MessagesSmsMessageSchema>

export const MessagesSendSmsResponseSchema = v.pipe(
  v.pipe(
    v.array(MessagesSmsMessageSchema),
    v.description('Array of SMS send results, one per recipient'),
  ),
  v.metadata({ ref: 'MessagesSendSmsResponse' }),
)

export type MessagesSendSmsResponse = v.InferOutput<typeof MessagesSendSmsResponseSchema>

export const MessagesSendTemplateRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        template_name: v.pipe(
          v.string(),
          v.description(
            "the immutable slug of a template that exists in the user's account. Make sure you don't use the template name as this one might change.",
          ),
        ),
        template_content: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('the name of the mc:edit editable region to inject into'),
                ),
                content: v.pipe(v.string(), v.description('the content to inject')),
              }),
            ),
          ),
          v.description(
            'an array of template content to send. Each item in the array should be a struct with two keys - name: the name of the content block to set the content for, and content: the actual content to put into the block',
          ),
        ),
        message: v.pipe(
          MessagesRequestComponentSchema,
          v.description(
            'the other information on the message to send - same as /messages/send, but without the html content',
          ),
        ),
        async: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
            ),
          ),
        ),
        ip_pool: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
            ),
          ),
        ),
        send_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
            ),
          ),
        ),
      }),
    ]),
    v.description('Request body for messages/send-template'),
  ),
  v.metadata({ ref: 'MessagesSendTemplateRequest' }),
)

export type MessagesSendTemplateRequest = v.InferOutput<typeof MessagesSendTemplateRequestSchema>

export const MessagesSendTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendTemplateResponse = v.InferOutput<typeof MessagesSendTemplateResponseSchema>

export const MetadataAddRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('A unique identifier for the metadata field'),
          v.metadata({ examples: ['group_id'] }),
        ),
        view_template: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              'Optional Mustache template to control how the metadata is rendered in your activity log',
            ),
            v.metadata({
              examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
            }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for adding a custom metadata field'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          name: 'group_id',
          view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MetadataAddRequest' }),
)

export type MetadataAddRequest = v.InferOutput<typeof MetadataAddRequestSchema>

export const MetadataResponseDataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Unique identifier for the metadata field'),
        v.metadata({ examples: ['group_id'] }),
      ),
      state: v.pipe(
        v.picklist(['active', 'delete', 'index', 'failed']),
        v.description('Current state of the metadata field'),
        v.metadata({ examples: ['active'] }),
      ),
      view_template: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
          v.description(
            'Mustache template to control how the metadata is rendered in activity logs',
          ),
          v.metadata({
            examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
          }),
        ),
      ),
    }),
    v.description('Response data for metadata field operations'),
    v.metadata({
      examples: [
        {
          name: 'group_id',
          state: 'active',
          view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MetadataResponseData' }),
)

export type MetadataResponseData = v.InferOutput<typeof MetadataResponseDataSchema>

export const MetadataAddResponseSchema = MetadataResponseDataSchema

export type MetadataAddResponse = v.InferOutput<typeof MetadataAddResponseSchema>

export const MetadataDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The unique identifier of the metadata field to delete'),
          v.metadata({ examples: ['group_id'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting a custom metadata field'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'group_id' }] }),
  ),
  v.metadata({ ref: 'MetadataDeleteRequest' }),
)

export type MetadataDeleteRequest = v.InferOutput<typeof MetadataDeleteRequestSchema>

export const MetadataDeleteResponseSchema = MetadataResponseDataSchema

export type MetadataDeleteResponse = v.InferOutput<typeof MetadataDeleteResponseSchema>

export const MetadataListRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing custom metadata fields'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'MetadataListRequest' }),
)

export type MetadataListRequest = v.InferOutput<typeof MetadataListRequestSchema>

export const MetadataListResponseSchema = v.pipe(
  v.pipe(
    v.array(MetadataResponseDataSchema),
    v.description('List of custom metadata fields for the account'),
  ),
  v.metadata({ ref: 'MetadataListResponse' }),
)

export type MetadataListResponse = v.InferOutput<typeof MetadataListResponseSchema>

export const MetadataSchema = MetadataResponseDataSchema

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MetadataUpdateRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The unique identifier of the metadata field to update'),
          v.metadata({ examples: ['group_id'] }),
        ),
        view_template: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            'Mustache template to control how the metadata is rendered in your activity log',
          ),
          v.metadata({
            examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
          }),
        ),
      }),
    ]),
    v.description('Request payload for updating a custom metadata field'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          name: 'group_id',
          view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MetadataUpdateRequest' }),
)

export type MetadataUpdateRequest = v.InferOutput<typeof MetadataUpdateRequestSchema>

export const MetadataUpdateResponseSchema = MetadataResponseDataSchema

export type MetadataUpdateResponse = v.InferOutput<typeof MetadataUpdateResponseSchema>

export const RejectsAddRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('An email address to block'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional comment describing the rejection'),
            v.metadata({ examples: ['Manually blocked due to spam complaints'] }),
          ),
        ),
        subaccount: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional unique identifier for the subaccount to limit the blacklist entry',
            ),
            v.metadata({ examples: ['cust-123'] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for adding an email to the rejection blacklist'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          email: 'user@example.com',
          comment: 'Manually blocked due to spam complaints',
          subaccount: 'cust-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectsAddRequest' }),
)

export type RejectsAddRequest = v.InferOutput<typeof RejectsAddRequestSchema>

export const RejectsAddResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address you provided'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      added: v.pipe(
        v.boolean(),
        v.description('Whether the operation succeeded'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Response for adding an email to the rejection blacklist'),
    v.metadata({ examples: [{ email: 'user@example.com', added: true }] }),
  ),
  v.metadata({ ref: 'RejectsAddResponse' }),
)

export type RejectsAddResponse = v.InferOutput<typeof RejectsAddResponseSchema>

export const RejectsAddSmsRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        phone: v.pipe(
          v.string(),
          v.description('A phone number to block in E.164 format'),
          v.metadata({ examples: ['+12025551234'] }),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional comment describing the rejection'),
            v.metadata({ examples: ['Manually blocked due to spam'] }),
          ),
        ),
        subaccount: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional unique identifier for the subaccount to limit the denylist entry',
            ),
            v.metadata({ examples: ['cust-123'] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for adding a phone number to the SMS rejection denylist'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          phone: '+12025551234',
          comment: 'Manually blocked due to spam',
          subaccount: 'cust-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectsAddSmsRequest' }),
)

export type RejectsAddSmsRequest = v.InferOutput<typeof RejectsAddSmsRequestSchema>

export const RejectsSmsRejectSchema = v.pipe(
  v.pipe(
    v.strictObject({
      phone: v.pipe(
        v.string(),
        v.description('The phone number you provided'),
        v.metadata({ examples: ['+12025551234'] }),
      ),
      added: v.optional(v.pipe(v.boolean(), v.description('Whether the add operation succeeded'))),
      deleted: v.optional(
        v.pipe(v.boolean(), v.description('Whether the delete operation succeeded')),
      ),
      subaccount: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The subaccount denylist that the phone number was affected in, if any'),
          v.metadata({ examples: ['cust-123'] }),
        ),
      ),
    }),
    v.description('Response for adding or deleting a phone number from the SMS rejection denylist'),
    v.metadata({ examples: [{ phone: '+12025551234', added: true }] }),
  ),
  v.metadata({ ref: 'RejectsSmsReject' }),
)

export type RejectsSmsReject = v.InferOutput<typeof RejectsSmsRejectSchema>

export const RejectsAddSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsAddSmsResponse = v.InferOutput<typeof RejectsAddSmsResponseSchema>

export const RejectsDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('An email address to remove from the blacklist'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        subaccount: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional unique identifier for the subaccount to limit the blacklist deletion',
            ),
            v.metadata({ examples: ['cust-123'] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for deleting an email from the rejection blacklist'),
    v.metadata({
      examples: [
        { key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com', subaccount: 'cust-123' },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectsDeleteRequest' }),
)

export type RejectsDeleteRequest = v.InferOutput<typeof RejectsDeleteRequestSchema>

export const RejectsDeleteResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address that was removed from the blacklist'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the address was deleted successfully'),
        v.metadata({ examples: [true] }),
      ),
      subaccount: v.optional(
        v.pipe(
          v.string(),
          v.description('The subaccount blacklist that the address was removed from, if any'),
          v.metadata({ examples: ['cust-123'] }),
        ),
      ),
    }),
    v.description('Response for deleting an email from the rejection blacklist'),
    v.metadata({
      examples: [{ email: 'user@example.com', deleted: true, subaccount: 'cust-123' }],
    }),
  ),
  v.metadata({ ref: 'RejectsDeleteResponse' }),
)

export type RejectsDeleteResponse = v.InferOutput<typeof RejectsDeleteResponseSchema>

export const RejectsDeleteSmsRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        phone: v.pipe(
          v.string(),
          v.description('A phone number in E.164 format'),
          v.metadata({ examples: ['+12025551234'] }),
        ),
        subaccount: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional unique identifier for the subaccount to limit the denylist deletion',
            ),
            v.metadata({ examples: ['cust-123'] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for deleting a phone number from the SMS rejection denylist'),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', phone: '+12025551234', subaccount: 'cust-123' }],
    }),
  ),
  v.metadata({ ref: 'RejectsDeleteSmsRequest' }),
)

export type RejectsDeleteSmsRequest = v.InferOutput<typeof RejectsDeleteSmsRequestSchema>

export const RejectsDeleteSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsDeleteSmsResponse = v.InferOutput<typeof RejectsDeleteSmsResponseSchema>

export const RejectsListRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          email: v.pipe(
            v.string(),
            v.description('An optional email address to search by'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          include_expired: v.pipe(
            v.boolean(),
            v.description('Whether to include rejections that have already expired'),
            v.metadata({ examples: [false] }),
          ),
          subaccount: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional unique identifier for the subaccount to limit the blacklist',
            ),
            v.metadata({ examples: ['cust-123'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for retrieving email rejection blacklist'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          email: 'user@example.com',
          include_expired: false,
          subaccount: 'cust-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectsListRequest' }),
)

export type RejectsListRequest = v.InferOutput<typeof RejectsListRequestSchema>

export const RejectsListResponseSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email that is blocked'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        reason: v.pipe(
          v.picklist(['hard-bounce', 'soft-bounce', 'spam', 'unsub', 'custom']),
          v.description('The type of event that caused this rejection'),
          v.metadata({ examples: ['hard-bounce'] }),
        ),
        detail: v.pipe(
          v.string(),
          v.description(
            'Extended details about the event, such as the SMTP diagnostic for bounces or the comment for manually-created rejections',
          ),
          v.metadata({ examples: ['550 5.1.1 User unknown'] }),
        ),
        created_at: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
          v.description('When the email was added to the blocklist'),
          v.metadata({ examples: ['2023-01-15 10:30:00'] }),
        ),
        last_event_at: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
          v.description(
            'The timestamp of the most recent event that either created or renewed this rejection',
          ),
          v.metadata({ examples: ['2023-01-15 10:30:00'] }),
        ),
        expires_at: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
          v.description('When the blocklist entry will expire (this may be in the past)'),
          v.metadata({ examples: ['2023-02-15 10:30:00'] }),
        ),
        expired: v.pipe(
          v.boolean(),
          v.description('Whether the blocklist entry has expired'),
          v.metadata({ examples: [false] }),
        ),
        sender: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description("The sender's email address"),
                    v.metadata({ examples: ['sender@example.com'] }),
                  ),
                  created_at: v.pipe(
                    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
                    v.description(
                      'The date and time that the sender was first seen by Mandrill as a UTC date string in YYYY-MM-DD HH:MM:SS format',
                    ),
                    v.metadata({ examples: ['2023-01-01 00:00:00'] }),
                  ),
                  sent: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of messages sent by this sender'),
                    v.metadata({ examples: [100] }),
                  ),
                  hard_bounces: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of hard bounces by messages by this sender'),
                    v.metadata({ examples: [5] }),
                  ),
                  soft_bounces: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of soft bounces by messages by this sender'),
                    v.metadata({ examples: [2] }),
                  ),
                  rejects: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of rejected messages by this sender'),
                    v.metadata({ examples: [7] }),
                  ),
                  complaints: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total number of spam complaints received for messages by this sender',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  unsubs: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total number of unsubscribe requests received for messages by this sender',
                    ),
                    v.metadata({ examples: [3] }),
                  ),
                }),
              ),
            ),
            v.description('The sender that this blocklist entry applies to, or null if none'),
          ),
        ),
        subaccount: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The subaccount that this denylist entry applies to, or null if none'),
            v.metadata({ examples: ['subaccount-123'] }),
          ),
        ),
      }),
    ),
    v.description('Response containing up to 1000 rejection blacklist entries'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'RejectsListResponse' }),
)

export type RejectsListResponse = v.InferOutput<typeof RejectsListResponseSchema>

export const RejectsListSmsRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          phone: v.pipe(
            v.string(),
            v.description('An optional phone number to search by in E.164 format'),
            v.metadata({ examples: ['+12025551234'] }),
          ),
          include_expired: v.pipe(
            v.boolean(),
            v.description('Whether to include rejections that have already expired'),
            v.metadata({ examples: [false] }),
          ),
          subaccount: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('An optional unique identifier for the subaccount to limit the denylist'),
            v.metadata({ examples: ['cust-123'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for retrieving the SMS rejection denylist'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          phone: '+12025551234',
          include_expired: false,
          subaccount: 'cust-123',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RejectsListSmsRequest' }),
)

export type RejectsListSmsRequest = v.InferOutput<typeof RejectsListSmsRequestSchema>

export const RejectsListSmsResponseSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        phone: v.pipe(
          v.string(),
          v.description('The phone number on the denylist'),
          v.metadata({ examples: ['+12025551234'] }),
        ),
        created_at: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
          v.description('The date and time that the entry was created'),
          v.metadata({ examples: ['2023-01-15 10:30:00'] }),
        ),
        expires_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))),
            v.description('The date and time that the entry expires'),
            v.metadata({ examples: ['2023-02-15 10:30:00'] }),
          ),
        ),
        expired: v.pipe(
          v.boolean(),
          v.description('Whether the entry has expired'),
          v.metadata({ examples: [false] }),
        ),
        subaccount: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The subaccount that the entry belongs to'),
            v.metadata({ examples: ['cust-123'] }),
          ),
        ),
      }),
    ),
    v.description('Response containing up to 1000 SMS rejection denylist entries'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'RejectsListSmsResponse' }),
)

export type RejectsListSmsResponse = v.InferOutput<typeof RejectsListSmsResponseSchema>

export const SendersAddDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
            v.maxCodePoints(255),
          ),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ]),
    v.description('Request body for adding a sender domain.'),
  ),
  v.metadata({ ref: 'SendersAddDomainRequest' }),
)

export type SendersAddDomainRequest = v.InferOutput<typeof SendersAddDomainRequestSchema>

export const VerificationDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        valid: v.pipe(v.boolean(), v.description('Whether this verification is valid.')),
        valid_after: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time that this verification was last tested.'),
        ),
        error: v.pipe(
          v.string(),
          v.description('An error message indicating why the verification failed.'),
        ),
      }),
    ),
    v.description('Details about the verification status of a domain.'),
  ),
  v.metadata({ ref: 'VerificationDetail' }),
)

export type VerificationDetail = v.InferOutput<typeof VerificationDetailSchema>

export const DmarcDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        valid: v.pipe(v.boolean(), v.description('Whether this verification is valid.')),
        error: v.pipe(
          v.string(),
          v.description('An error message indicating why the verification failed.'),
        ),
      }),
    ),
    v.description('Details about the DMARC status of a domain.'),
  ),
  v.metadata({ ref: 'DmarcDetail' }),
)

export type DmarcDetail = v.InferOutput<typeof DmarcDetailSchema>

export const SendersSenderDomainSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.metadata({ examples: ['example.com'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time that the sending domain was first seen.'),
        ),
        last_tested_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time that the sending domain was last tested.'),
        ),
        spf: v.pipe(
          VerificationDetailSchema,
          v.description("Details about the domain's SPF record."),
        ),
        dkim: v.pipe(
          VerificationDetailSchema,
          v.description("Details about the domain's DKIM record."),
        ),
        dkim2: v.pipe(
          VerificationDetailSchema,
          v.description("Details about the domain's second DKIM record."),
        ),
        dmarc: v.pipe(DmarcDetailSchema, v.description("Details about the domain's DMARC record.")),
        verified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time that the sending domain was verified.'),
        ),
        valid_signing: v.pipe(
          v.boolean(),
          v.description('Whether this domain can be used to sign messages.'),
        ),
        verify_txt_key: v.pipe(
          v.string(),
          v.description('The key for the TXT record used to verify the domain.'),
        ),
      }),
    ),
    v.description('A domain used for sending by the account, including verification status.'),
  ),
  v.metadata({ ref: 'SendersSenderDomain' }),
)

export type SendersSenderDomain = v.InferOutput<typeof SendersSenderDomainSchema>

export const SendersAddDomainResponseSchema = SendersSenderDomainSchema

export type SendersAddDomainResponse = v.InferOutput<typeof SendersAddDomainResponseSchema>

export const SendersCheckDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
            v.maxCodePoints(255),
          ),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ]),
    v.description('Request body for checking a sender domain.'),
  ),
  v.metadata({ ref: 'SendersCheckDomainRequest' }),
)

export type SendersCheckDomainRequest = v.InferOutput<typeof SendersCheckDomainRequestSchema>

export const SendersCheckDomainResponseSchema = SendersSenderDomainSchema

export type SendersCheckDomainResponse = v.InferOutput<typeof SendersCheckDomainResponseSchema>

export const SendersDeleteDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.object({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
            v.maxCodePoints(255),
          ),
          v.description('the domain name to delete'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ]),
    v.description('Request body for deleting a sender domain.'),
  ),
  v.metadata({ ref: 'SendersDeleteDomainRequest' }),
)

export type SendersDeleteDomainRequest = v.InferOutput<typeof SendersDeleteDomainRequestSchema>

export const SendersDeleteDomainResponseSchema = SendersSenderDomainSchema

export type SendersDeleteDomainResponse = v.InferOutput<typeof SendersDeleteDomainResponseSchema>

export const SendersDomainsRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing sender domains'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'SendersDomainsRequest' }),
)

export type SendersDomainsRequest = v.InferOutput<typeof SendersDomainsRequestSchema>

export const SendersDomainsResponseSchema = v.pipe(
  v.pipe(
    v.array(SendersSenderDomainSchema),
    v.description('Array of sender domain information for each sending domain used by the account'),
  ),
  v.metadata({ ref: 'SendersDomainsResponse' }),
)

export type SendersDomainsResponse = v.InferOutput<typeof SendersDomainsResponseSchema>

export const SendersHourStatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('UTC hour in YYYY-MM-DD HH:MM:SS'),
          v.metadata({ examples: ['2013-01-01 15:30:27'] }),
        ),
        sent: v.pipe(v.number(), v.integer()),
        hard_bounces: v.pipe(v.number(), v.integer()),
        soft_bounces: v.pipe(v.number(), v.integer()),
        rejects: v.pipe(v.number(), v.integer()),
        complaints: v.pipe(v.number(), v.integer()),
        opens: v.pipe(v.number(), v.integer()),
        unique_opens: v.pipe(v.number(), v.integer()),
        clicks: v.pipe(v.number(), v.integer()),
        unique_clicks: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description('Hourly stats row for a sender over the last 30 days.'),
  ),
  v.metadata({ ref: 'SendersHourStat' }),
)

export type SendersHourStat = v.InferOutput<typeof SendersHourStatSchema>

export const SendersInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        address: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the sender'),
          v.metadata({ examples: ['sender.example@mandrillapp.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for retrieving detailed information about a single sender'),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' }],
    }),
  ),
  v.metadata({ ref: 'SendersInfoRequest' }),
)

export type SendersInfoRequest = v.InferOutput<typeof SendersInfoRequestSchema>

export const SendersInfoResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      SenderSchema,
      v.partial(
        v.object({
          stats: v.partial(
            v.object({
              today: StatsWindowSchema,
              last_7_days: StatsWindowSchema,
              last_30_days: StatsWindowSchema,
              last_60_days: StatsWindowSchema,
              last_90_days: StatsWindowSchema,
            }),
          ),
        }),
      ),
    ]),
    v.description('Detailed sender info including time-window stats.'),
  ),
  v.metadata({ ref: 'SendersInfoResponse' }),
)

export type SendersInfoResponse = v.InferOutput<typeof SendersInfoResponseSchema>

export const SendersListRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing senders used by this account'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'SendersListRequest' }),
)

export type SendersListRequest = v.InferOutput<typeof SendersListRequestSchema>

export const SendersListResponseSchema = v.pipe(
  v.pipe(
    v.array(SenderSchema),
    v.description('Array of sender information for each sending address used by the account'),
  ),
  v.metadata({ ref: 'SendersListResponse' }),
)

export type SendersListResponse = v.InferOutput<typeof SendersListResponseSchema>

export const SendersTimeSeriesRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        address: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the sender'),
          v.metadata({ examples: ['sender.example@mandrillapp.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for retrieving hourly stats for a sender'),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' }],
    }),
  ),
  v.metadata({ ref: 'SendersTimeSeriesRequest' }),
)

export type SendersTimeSeriesRequest = v.InferOutput<typeof SendersTimeSeriesRequestSchema>

export const SendersTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.array(SendersHourStatSchema),
    v.description('Array of hourly stats for a sender over the last 30 days'),
  ),
  v.metadata({ ref: 'SendersTimeSeriesResponse' }),
)

export type SendersTimeSeriesResponse = v.InferOutput<typeof SendersTimeSeriesResponseSchema>

export const SendersVerifyDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('A domain name at which you can receive email'),
          v.metadata({ examples: ['example.com'] }),
        ),
        mailbox: v.pipe(
          v.string(),
          v.description('A mailbox at the domain where the verification email should be sent'),
          v.metadata({ examples: ['postmaster'] }),
        ),
      }),
    ]),
    v.description(
      'Request payload for sending a verification email to verify ownership of a domain',
    ),
    v.metadata({
      examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'example.com', mailbox: 'postmaster' }],
    }),
  ),
  v.metadata({ ref: 'SendersVerifyDomainRequest' }),
)

export type SendersVerifyDomainRequest = v.InferOutput<typeof SendersVerifyDomainRequestSchema>

export const SendersVerifyDomainResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.picklist(['sent', 'already_verified']),
      domain: v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      email: v.pipe(v.string(), v.email()),
    }),
    v.description('Result of a sender domain verification email request.'),
    v.metadata({
      examples: [{ status: 'sent', domain: 'example.com', email: 'postmaster@example.com' }],
    }),
  ),
  v.metadata({ ref: 'SendersVerifyDomainResponse' }),
)

export type SendersVerifyDomainResponse = v.InferOutput<typeof SendersVerifyDomainResponseSchema>

export const SubaccountsAddRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A unique identifier for the subaccount to be used in sending calls'),
          v.metadata({ examples: ['cust-123'] }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('An optional display name to further identify the subaccount'),
            v.metadata({ examples: ['ABC Widgets, Inc.'] }),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional extra text to associate with the subaccount'),
            v.metadata({ examples: ['Free plan user, signed up on 2013-01-01 12:00:00'] }),
          ),
        ),
        custom_quota: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for creating a new subaccount'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          id: 'cust-123',
          name: 'ABC Widgets, Inc.',
          notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
          custom_quota: null,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SubaccountsAddRequest' }),
)

export type SubaccountsAddRequest = v.InferOutput<typeof SubaccountsAddRequestSchema>

export const SubaccountsSubaccountSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Unique identifier for the subaccount'),
        v.metadata({ examples: ['4532345'] }),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Optional display name for the subaccount'),
          v.metadata({ examples: ['My Subaccount'] }),
        ),
      ),
      created_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        v.description('Date and time the subaccount was created in UTC YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2025-08-29 18:48:02.82578'] }),
      ),
      first_sent_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))),
          v.description(
            'Date and time that the subaccount first sent as a UTC string in YYYY-MM-DD HH:MM:SS format',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      status: v.pipe(
        v.picklist(['active', 'paused']),
        v.description('Current sending status of the subaccount'),
        v.metadata({ examples: ['active'] }),
      ),
      reputation: v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(100)),
        v.description('Subaccount reputation on a scale from 0 to 100'),
        v.metadata({ examples: [33] }),
      ),
      sent_weekly: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of emails the subaccount has sent so far this week (weeks start on midnight Monday, UTC)',
        ),
        v.metadata({ examples: [0] }),
      ),
      sent_monthly: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of emails the subaccount has sent so far this month (months start on midnight of the 1st, UTC)',
        ),
        v.metadata({ examples: [0] }),
      ),
      sent_total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails the subaccount has sent since it was created'),
        v.metadata({ examples: [0] }),
      ),
      custom_quota: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Optional manual hourly quota for the subaccount. Only present when explicitly set during creation/update',
          ),
        ),
      ),
    }),
    v.description(
      'Basic subaccount information returned by most operations (add, update, delete, pause, resume, list)',
    ),
  ),
  v.metadata({ ref: 'SubaccountsSubaccount' }),
)

export type SubaccountsSubaccount = v.InferOutput<typeof SubaccountsSubaccountSchema>

export const SubaccountsAddResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsAddResponse = v.InferOutput<typeof SubaccountsAddResponseSchema>

export const SubaccountsDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the subaccount to delete'),
          v.metadata({ examples: ['cust-123'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting a subaccount'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }] }),
  ),
  v.metadata({ ref: 'SubaccountsDeleteRequest' }),
)

export type SubaccountsDeleteRequest = v.InferOutput<typeof SubaccountsDeleteRequestSchema>

export const SubaccountsDeleteResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsDeleteResponse = v.InferOutput<typeof SubaccountsDeleteResponseSchema>

export const SubaccountsInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the subaccount to query'),
          v.metadata({ examples: ['cust-123'] }),
        ),
      }),
    ]),
    v.description('Request payload for subaccount operations requiring only a subaccount ID'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }] }),
  ),
  v.metadata({ ref: 'SubaccountsInfoRequest' }),
)

export type SubaccountsInfoRequest = v.InferOutput<typeof SubaccountsInfoRequestSchema>

export const SubaccountsInfoResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      SubaccountsSubaccountSchema,
      v.object({
        sent_hourly: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of emails the subaccount has sent in the last hour'),
          v.metadata({ examples: [0] }),
        ),
        hourly_quota: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current hourly quota for the subaccount, either manual or reputation-based',
          ),
          v.metadata({ examples: [250] }),
        ),
        notes: v.pipe(
          v.string(),
          v.description('Optional extra text to associate with the subaccount'),
          v.metadata({ examples: [''] }),
        ),
        last_30_days: v.pipe(
          StatsWindowSchema,
          v.description('Sending statistics for this subaccount in the last 30 days'),
        ),
      }),
    ]),
    v.description(
      'Complete subaccount information including sending statistics and configuration (returned by info endpoint)',
    ),
  ),
  v.metadata({ ref: 'SubaccountsInfoResponse' }),
)

export type SubaccountsInfoResponse = v.InferOutput<typeof SubaccountsInfoResponseSchema>

export const SubaccountsListRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          q: v.pipe(
            v.string(),
            v.description("An optional prefix to filter the subaccounts' ids and names"),
            v.metadata({ examples: ['cust-1'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for listing subaccounts, optionally filtered by a prefix'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', q: 'cust-1' }] }),
  ),
  v.metadata({ ref: 'SubaccountsListRequest' }),
)

export type SubaccountsListRequest = v.InferOutput<typeof SubaccountsListRequestSchema>

export const SubaccountsListResponseSchema = v.pipe(
  v.pipe(
    v.array(SubaccountsSubaccountSchema),
    v.description('List of subaccounts for the account, up to a maximum of 1,000'),
  ),
  v.metadata({ ref: 'SubaccountsListResponse' }),
)

export type SubaccountsListResponse = v.InferOutput<typeof SubaccountsListResponseSchema>

export const SubaccountsPauseRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the subaccount to pause'),
          v.metadata({ examples: ['cust-123'] }),
        ),
      }),
    ]),
    v.description('Request payload for pausing a subaccount'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }] }),
  ),
  v.metadata({ ref: 'SubaccountsPauseRequest' }),
)

export type SubaccountsPauseRequest = v.InferOutput<typeof SubaccountsPauseRequestSchema>

export const SubaccountsPauseResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsPauseResponse = v.InferOutput<typeof SubaccountsPauseResponseSchema>

export const SubaccountsResumeRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the subaccount to resume'),
          v.metadata({ examples: ['cust-123'] }),
        ),
      }),
    ]),
    v.description('Request payload for resuming a paused subaccount'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }] }),
  ),
  v.metadata({ ref: 'SubaccountsResumeRequest' }),
)

export type SubaccountsResumeRequest = v.InferOutput<typeof SubaccountsResumeRequestSchema>

export const SubaccountsResumeResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsResumeResponse = v.InferOutput<typeof SubaccountsResumeResponseSchema>

export const SubaccountsUpdateRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the subaccount to update'),
          v.metadata({ examples: ['cust-123'] }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('An optional display name to further identify the subaccount'),
            v.metadata({ examples: ['ABC Widgets, Inc.'] }),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional extra text to associate with the subaccount'),
            v.metadata({ examples: ['Free plan user, signed up on 2013-01-01 12:00:00'] }),
          ),
        ),
        custom_quota: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for updating an existing subaccount'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          id: 'cust-123',
          name: 'ABC Widgets, Inc.',
          notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
          custom_quota: null,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SubaccountsUpdateRequest' }),
)

export type SubaccountsUpdateRequest = v.InferOutput<typeof SubaccountsUpdateRequestSchema>

export const SubaccountsUpdateResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsUpdateResponse = v.InferOutput<typeof SubaccountsUpdateResponseSchema>

export const TagsAllTimeSeriesRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for retrieving time series data for all tags'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'TagsAllTimeSeriesRequest' }),
)

export type TagsAllTimeSeriesRequest = v.InferOutput<typeof TagsAllTimeSeriesRequestSchema>

export const TagsTagTimeSeriesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails sent during the hour'),
      ),
      hard_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails that hard bounced during the hour'),
      ),
      soft_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails that soft bounced during the hour'),
      ),
      rejects: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails rejected during the hour'),
      ),
      complaints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of spam complaints received during the hour'),
      ),
      unsubs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unsubscribe requests received during the hour'),
      ),
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails opened during the hour'),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unique opens generated by messages sent during the hour'),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of tracked URLs clicked during the hour'),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unique clicks generated by messages sent during the hour'),
      ),
      time: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        v.description('The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2025-08-29 15:00:00'] }),
      ),
    }),
    v.description('Hourly statistics for a tag in a specific time period'),
  ),
  v.metadata({ ref: 'TagsTagTimeSeries' }),
)

export type TagsTagTimeSeries = v.InferOutput<typeof TagsTagTimeSeriesSchema>

export const TagsTimeSeriesWithTagSchema = v.pipe(
  v.pipe(
    v.intersect([
      TagsTagTimeSeriesSchema,
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['tag'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          tag: v.pipe(
            v.string(),
            v.description('Tag name for this time series entry'),
            v.metadata({ examples: ['test'] }),
          ),
        }),
      ),
    ]),
    v.description('Hourly statistics for a tag in a specific time period, including the tag name'),
  ),
  v.metadata({ ref: 'TagsTimeSeriesWithTag' }),
)

export type TagsTimeSeriesWithTag = v.InferOutput<typeof TagsTimeSeriesWithTagSchema>

export const TagsAllTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.array(TagsTimeSeriesWithTagSchema),
    v.description('Array of hourly stats across all tags for the last 30 days'),
  ),
  v.metadata({ ref: 'TagsAllTimeSeriesResponse' }),
)

export type TagsAllTimeSeriesResponse = v.InferOutput<typeof TagsAllTimeSeriesResponseSchema>

export const TagsDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.pipe(
        v.strictObject({}),
        v.check((input) => ['tag'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          tag: v.pipe(
            v.string(),
            v.description('An existing tag name'),
            v.metadata({ examples: ['example-tag'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for deleting a tag'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }] }),
  ),
  v.metadata({ ref: 'TagsDeleteRequest' }),
)

export type TagsDeleteRequest = v.InferOutput<typeof TagsDeleteRequestSchema>

export const TagsDeleteResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      tag: v.pipe(
        v.string(),
        v.description('The name of the tag that was deleted'),
        v.metadata({ examples: ['example-tag'] }),
      ),
      sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of emails sent with this tag before deletion'),
      ),
      hard_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of hard bounces for emails with this tag before deletion'),
      ),
      soft_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of soft bounces for emails with this tag before deletion'),
      ),
      rejects: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of rejected emails with this tag before deletion'),
      ),
      complaints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of spam complaints for emails with this tag before deletion'),
      ),
      unsubs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unsubscribe requests for emails with this tag before deletion',
        ),
      ),
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of times emails with this tag were opened before deletion'),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of tracked URLs clicked in emails with this tag before deletion',
        ),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique opens for emails with this tag before deletion'),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique clicks for emails with this tag before deletion'),
      ),
      reputation: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Final reputation score of the tag before deletion'),
      ),
    }),
    v.description(
      'Response containing information about a deleted tag including its final statistics',
    ),
  ),
  v.metadata({ ref: 'TagsDeleteResponse' }),
)

export type TagsDeleteResponse = v.InferOutput<typeof TagsDeleteResponseSchema>

export const TagsInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.pipe(
        v.strictObject({}),
        v.check((input) => ['tag'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          tag: v.pipe(
            v.string(),
            v.description('An existing tag name'),
            v.metadata({ examples: ['example-tag'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for getting tag info'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }] }),
  ),
  v.metadata({ ref: 'TagsInfoRequest' }),
)

export type TagsInfoRequest = v.InferOutput<typeof TagsInfoRequestSchema>

export const TagsInfoResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      tag: v.pipe(v.string(), v.description('Tag name'), v.metadata({ examples: ['test'] })),
      sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of emails sent with this tag'),
      ),
      hard_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of hard bounces for emails with this tag'),
      ),
      soft_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of soft bounces for emails with this tag'),
      ),
      rejects: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of rejected emails with this tag'),
      ),
      complaints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of spam complaints for emails with this tag'),
      ),
      unsubs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unsubscribe requests for emails with this tag'),
      ),
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of times emails with this tag have been opened'),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of tracked URLs clicked in emails with this tag'),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique opens for emails with this tag'),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique clicks for emails with this tag'),
      ),
      reputation: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Tag reputation score on scale 0-100'),
      ),
      stats: v.pipe(
        v.object({
          today: StatsWindowSchema,
          last_7_days: StatsWindowSchema,
          last_30_days: StatsWindowSchema,
          last_60_days: StatsWindowSchema,
          last_90_days: StatsWindowSchema,
        }),
        v.description("Aggregate summary of the tag's sending stats across different time windows"),
      ),
    }),
    v.description(
      'Detailed tag information including aggregate statistics across different time windows',
    ),
  ),
  v.metadata({ ref: 'TagsInfoResponse' }),
)

export type TagsInfoResponse = v.InferOutput<typeof TagsInfoResponseSchema>

export const TagsListRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing all user-defined tags'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'TagsListRequest' }),
)

export type TagsListRequest = v.InferOutput<typeof TagsListRequestSchema>

export const TagsTagSchema = v.pipe(
  v.pipe(
    v.strictObject({
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('User ID associated with this tag'),
      ),
      tag: v.pipe(v.string(), v.description('Tag name'), v.metadata({ examples: ['test'] })),
      sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of emails sent with this tag'),
      ),
      hard_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of hard bounces for emails with this tag'),
      ),
      soft_bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of soft bounces for emails with this tag'),
      ),
      rejects: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of rejected emails with this tag'),
      ),
      complaints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of spam complaints for emails with this tag'),
      ),
      unsubs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unsubscribe requests for emails with this tag'),
      ),
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of times emails with this tag have been opened'),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of tracked URLs clicked in emails with this tag'),
      ),
      content_reviews: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of content reviews for this tag'),
      ),
      content_rejections: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of content rejections for this tag'),
      ),
      reject_resets: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of reject resets for this tag'),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique opens for emails with this tag'),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique clicks for emails with this tag'),
      ),
      reputation: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Tag reputation score on scale 0-100'),
      ),
      confidence: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Confidence score for this tag'),
      ),
    }),
    v.description('Tag information including sending statistics and reputation metrics'),
  ),
  v.metadata({ ref: 'TagsTag' }),
)

export type TagsTag = v.InferOutput<typeof TagsTagSchema>

export const TagsListResponseSchema = v.pipe(
  v.pipe(v.array(TagsTagSchema), v.description('Array of tags used in the account')),
  v.metadata({ ref: 'TagsListResponse' }),
)

export type TagsListResponse = v.InferOutput<typeof TagsListResponseSchema>

export const TagsTimeSeriesRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.pipe(
        v.strictObject({}),
        v.check((input) => ['tag'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          tag: v.pipe(
            v.string(),
            v.description('An existing tag name'),
            v.metadata({ examples: ['example-tag'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for getting tag time series data'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }] }),
  ),
  v.metadata({ ref: 'TagsTimeSeriesRequest' }),
)

export type TagsTimeSeriesRequest = v.InferOutput<typeof TagsTimeSeriesRequestSchema>

export const TagsTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.array(TagsTagTimeSeriesSchema),
    v.description('Array of hourly stats for the last 30 days for a tag'),
  ),
  v.metadata({ ref: 'TagsTimeSeriesResponse' }),
)

export type TagsTimeSeriesResponse = v.InferOutput<typeof TagsTimeSeriesResponseSchema>

export const TemplatesAddRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('Name for the new template - must be unique'),
          v.metadata({ examples: ['Example Template'] }),
        ),
        from_email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('Default sending address for emails sent using this template'),
            v.metadata({ examples: ['sender@example.com'] }),
          ),
        ),
        from_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Default from name to be used'),
            v.metadata({ examples: ['Example Name'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Default subject line to be used'),
            v.metadata({ examples: ['Welcome to our service'] }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'HTML code for the template with mc:edit attributes for editable elements',
            ),
            v.metadata({ examples: ['<div>example code</div>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Default text part to be used when sending with this template'),
            v.metadata({ examples: ['Example text content'] }),
          ),
        ),
        publish: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Set to false to add a draft template without publishing'),
          v.metadata({ examples: [false] }),
        ),
        labels: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(100))), v.maxLength(10)),
            v.description('Optional array of up to 10 labels to use for filtering templates'),
            v.metadata({ examples: [['example-label']] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for adding a new template'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'TemplatesAddRequest' }),
)

export type TemplatesAddRequest = v.InferOutput<typeof TemplatesAddRequestSchema>

export const TemplatesTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      slug: v.pipe(
        v.string(),
        v.description('Immutable unique identifier for the template'),
        v.metadata({ examples: ['test-template'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Human-readable name of the template'),
        v.metadata({ examples: ['test-template'] }),
      ),
      labels: v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(100))), v.maxLength(10)),
        v.description('Array of labels for filtering templates'),
        v.metadata({ examples: [[]] }),
      ),
      code: v.pipe(
        v.nullable(v.string()),
        v.description('Draft HTML code for the template with mc:edit attributes'),
        v.metadata({ examples: ['<p>test</p>'] }),
      ),
      subject: v.pipe(
        v.nullable(v.string()),
        v.description('Draft default subject line'),
        v.metadata({ examples: ['test'] }),
      ),
      from_email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('Draft default sending address'),
        v.metadata({ examples: ['test@mailchimp.com'] }),
      ),
      from_name: v.pipe(
        v.nullable(v.string()),
        v.description('Draft default from name'),
        v.metadata({ examples: ['Freddie'] }),
      ),
      text: v.pipe(
        v.nullable(v.string()),
        v.description('Draft default text part'),
        v.metadata({ examples: ['test'] }),
      ),
      publish_name: v.pipe(
        v.string(),
        v.description('Published name of the template'),
        v.metadata({ examples: ['test-template'] }),
      ),
      publish_code: v.pipe(
        v.nullable(v.string()),
        v.description('Published HTML code for the template'),
        v.metadata({ examples: ['<p>test</p>'] }),
      ),
      publish_subject: v.pipe(
        v.nullable(v.string()),
        v.description('Published default subject line'),
        v.metadata({ examples: ['test'] }),
      ),
      publish_from_email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('Published default sending address'),
        v.metadata({ examples: ['test@mailchimp.com'] }),
      ),
      publish_from_name: v.pipe(
        v.nullable(v.string()),
        v.description('Published default from name'),
        v.metadata({ examples: ['Freddie'] }),
      ),
      publish_text: v.pipe(
        v.nullable(v.string()),
        v.description('Published default text part'),
        v.metadata({ examples: ['test'] }),
      ),
      published_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Date and time when template was last published in UTC YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2025-08-29 18:47:40'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2025-08-29 18:47:40.26276'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2025-08-29 18:47:40.26277'] }),
      ),
      draft_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
        ),
        v.metadata({ examples: ['2025-08-29 18:47:40'] }),
      ),
      is_broken_template: v.pipe(
        v.boolean(),
        v.description('Whether the template has broken syntax or references'),
        v.metadata({ examples: [false] }),
      ),
    }),
    v.description('Template information including content, metadata, and settings'),
  ),
  v.metadata({ ref: 'TemplatesTemplate' }),
)

export type TemplatesTemplate = v.InferOutput<typeof TemplatesTemplateSchema>

export const TemplatesAddResponseSchema = TemplatesTemplateSchema

export type TemplatesAddResponse = v.InferOutput<typeof TemplatesAddResponseSchema>

export const TemplatesDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('Immutable slug of an existing template'),
          v.metadata({ examples: ['example-template'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting a template'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'example-template' }] }),
  ),
  v.metadata({ ref: 'TemplatesDeleteRequest' }),
)

export type TemplatesDeleteRequest = v.InferOutput<typeof TemplatesDeleteRequestSchema>

export const TemplatesDeleteResponseSchema = TemplatesTemplateSchema

export type TemplatesDeleteResponse = v.InferOutput<typeof TemplatesDeleteResponseSchema>

export const TemplatesInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('Immutable name of an existing template'),
          v.metadata({ examples: ['Example Template'] }),
        ),
      }),
    ]),
    v.description('Request payload for getting template information'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }] }),
  ),
  v.metadata({ ref: 'TemplatesInfoRequest' }),
)

export type TemplatesInfoRequest = v.InferOutput<typeof TemplatesInfoRequestSchema>

export const TemplatesInfoResponseSchema = TemplatesTemplateSchema

export type TemplatesInfoResponse = v.InferOutput<typeof TemplatesInfoResponseSchema>

export const TemplatesListRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.partial(
        v.strictObject({
          label: v.pipe(
            v.nullable(v.string()),
            v.description('Optional label to filter the templates'),
            v.metadata({ examples: ['example-label'] }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for listing templates'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', label: 'example-label' }] }),
  ),
  v.metadata({ ref: 'TemplatesListRequest' }),
)

export type TemplatesListRequest = v.InferOutput<typeof TemplatesListRequestSchema>

export const TemplatesListResponseSchema = v.pipe(
  v.pipe(
    v.array(TemplatesTemplateSchema),
    v.description('Array of templates available to the account'),
  ),
  v.metadata({ ref: 'TemplatesListResponse' }),
)

export type TemplatesListResponse = v.InferOutput<typeof TemplatesListResponseSchema>

export const TemplatesPublishRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('Immutable name of an existing template'),
          v.metadata({ examples: ['Example Template'] }),
        ),
      }),
    ]),
    v.description('Request payload for publishing a template'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }] }),
  ),
  v.metadata({ ref: 'TemplatesPublishRequest' }),
)

export type TemplatesPublishRequest = v.InferOutput<typeof TemplatesPublishRequestSchema>

export const TemplatesPublishResponseSchema = TemplatesTemplateSchema

export type TemplatesPublishResponse = v.InferOutput<typeof TemplatesPublishResponseSchema>

export const TemplateContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.nullable(v.string()),
          v.description('Name of the mc:edit editable region to inject into'),
          v.metadata({ examples: ['editable'] }),
        ),
        content: v.pipe(
          v.nullable(v.string()),
          v.description('Content to inject into the editable region'),
          v.metadata({ examples: ['content'] }),
        ),
      }),
    ),
    v.description(
      'Content injection for template editable regions. Fields are optional to allow empty objects.',
    ),
  ),
  v.metadata({ ref: 'TemplateContent' }),
)

export type TemplateContent = v.InferOutput<typeof TemplateContentSchema>

export const TemplatesRenderRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        template_name: v.pipe(
          v.string(),
          v.description("Immutable name or slug of a template that exists in the user's account"),
          v.metadata({ examples: ['example-template'] }),
        ),
        template_content: v.pipe(
          v.array(TemplateContentSchema),
          v.description('Array of template content to render'),
        ),
        merge_vars: v.optional(
          v.pipe(
            v.nullable(v.array(MergeVarSchema)),
            v.description('Optional merge variables to use for injecting merge field content'),
          ),
        ),
      }),
    ]),
    v.description('Request payload for rendering a template with content and merge variables'),
    v.metadata({
      examples: [
        {
          key: 'ONzNrsmbtNXoIKyfPmjnig',
          template_name: 'example-template',
          template_content: [{ name: 'editable', content: 'content' }],
          merge_vars: [{ name: 'merge1', content: 'merge1 content' }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'TemplatesRenderRequest' }),
)

export type TemplatesRenderRequest = v.InferOutput<typeof TemplatesRenderRequestSchema>

export const TemplatesRenderResponseSchema = v.pipe(
  v.pipe(
    v.object({
      html: v.pipe(
        v.string(),
        v.description('Rendered HTML as a string with content and merge variables injected'),
        v.metadata({ examples: ['<div>Rendered template content with merge variables</div>'] }),
      ),
    }),
    v.description('Result of rendering a template with content and merge variables'),
  ),
  v.metadata({ ref: 'TemplatesRenderResponse' }),
)

export type TemplatesRenderResponse = v.InferOutput<typeof TemplatesRenderResponseSchema>

export const TemplatesTemplateHistorySchema = v.pipe(
  v.pipe(
    v.object({
      time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Hour as a UTC date string in YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2013-01-01 15:00:00'] }),
      ),
      sent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of emails sent during the hour'),
        v.metadata({ examples: [42] }),
      ),
      hard_bounces: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of emails that hard bounced during the hour'),
        v.metadata({ examples: [1] }),
      ),
      soft_bounces: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of emails that soft bounced during the hour'),
        v.metadata({ examples: [2] }),
      ),
      rejects: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of emails that were rejected during the hour'),
        v.metadata({ examples: [0] }),
      ),
      complaints: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of spam complaints received during the hour'),
        v.metadata({ examples: [0] }),
      ),
      opens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of emails opened during the hour'),
        v.metadata({ examples: [15] }),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of unique opens generated by messages sent during the hour'),
        v.metadata({ examples: [12] }),
      ),
      clicks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of tracked URLs clicked during the hour'),
        v.metadata({ examples: [8] }),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of unique clicks generated by messages sent during the hour'),
        v.metadata({ examples: [5] }),
      ),
    }),
    v.description('Hourly statistics for template usage'),
  ),
  v.metadata({ ref: 'TemplatesTemplateHistory' }),
)

export type TemplatesTemplateHistory = v.InferOutput<typeof TemplatesTemplateHistorySchema>

export const TemplatesTimeSeriesRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('Name of an existing template'),
          v.metadata({ examples: ['Example Template'] }),
        ),
      }),
    ]),
    v.description('Request payload for getting template time series data'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }] }),
  ),
  v.metadata({ ref: 'TemplatesTimeSeriesRequest' }),
)

export type TemplatesTimeSeriesRequest = v.InferOutput<typeof TemplatesTimeSeriesRequestSchema>

export const TemplatesTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.array(TemplatesTemplateHistorySchema),
    v.description('Array of hourly stats for the last 30 days for a template'),
  ),
  v.metadata({ ref: 'TemplatesTimeSeriesResponse' }),
)

export type TemplatesTimeSeriesResponse = v.InferOutput<typeof TemplatesTimeSeriesResponseSchema>

export const TemplatesUpdateRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('Immutable name of an existing template'),
          v.metadata({ examples: ['Example Template'] }),
        ),
        from_email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('New default sending address'),
            v.metadata({ examples: ['sender@example.com'] }),
          ),
        ),
        from_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('New default from name'),
            v.metadata({ examples: ['Example Name'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('New default subject line'),
            v.metadata({ examples: ['Welcome to our service'] }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('New code for the template'),
            v.metadata({ examples: ['<div>new example code</div>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('New default text part to be used'),
            v.metadata({ examples: ['Example text content'] }),
          ),
        ),
        publish: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Set to false to update the draft version without publishing'),
          v.metadata({ examples: [false] }),
        ),
        labels: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(100))), v.maxLength(10))),
            v.description('Optional array of up to 10 labels to use for filtering templates'),
            v.metadata({ examples: [['example-label']] }),
          ),
        ),
      }),
    ]),
    v.description('Request payload for updating an existing template'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'TemplatesUpdateRequest' }),
)

export type TemplatesUpdateRequest = v.InferOutput<typeof TemplatesUpdateRequestSchema>

export const TemplatesUpdateResponseSchema = TemplatesTemplateSchema

export type TemplatesUpdateResponse = v.InferOutput<typeof TemplatesUpdateResponseSchema>

export const UrlsAddTrackingDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('A domain name to add for tracking'),
          v.metadata({ examples: ['track.example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for adding a tracking domain to your account'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }] }),
  ),
  v.metadata({ ref: 'UrlsAddTrackingDomainRequest' }),
)

export type UrlsAddTrackingDomainRequest = v.InferOutput<typeof UrlsAddTrackingDomainRequestSchema>

export const TrackingDomainSchema = v.pipe(
  v.pipe(
    v.object({
      domain: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
        v.description('The tracking domain name'),
        v.metadata({ examples: ['track.example.com'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)),
        v.description('When the domain was added to the account'),
        v.metadata({ examples: ['2025-08-15 17:01:12.34214'] }),
      ),
      last_tested_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)),
        v.description('When the domain was last tested for CNAME configuration'),
        v.metadata({ examples: ['2025-08-15 17:01:12.39638'] }),
      ),
      cname: v.pipe(
        v.object({
          valid: v.pipe(
            v.boolean(),
            v.description('Whether the CNAME record is properly configured'),
            v.metadata({ examples: [false] }),
          ),
          valid_after: v.pipe(
            v.nullable(v.string()),
            v.description('When the CNAME will be valid (if applicable)'),
            v.metadata({ examples: [null] }),
          ),
          error: v.pipe(
            v.nullable(v.string()),
            v.description('An error describing the CNAME record, or null if the record is correct'),
          ),
        }),
        v.description('CNAME record verification status and details'),
      ),
      valid_tracking: v.pipe(
        v.boolean(),
        v.description('Whether this domain is ready to be used for tracking'),
        v.metadata({ examples: [false] }),
      ),
    }),
    v.description('Tracking domain configuration and verification status'),
  ),
  v.metadata({ ref: 'TrackingDomain' }),
)

export type TrackingDomain = v.InferOutput<typeof TrackingDomainSchema>

export const UrlsAddTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsAddTrackingDomainResponse = v.InferOutput<
  typeof UrlsAddTrackingDomainResponseSchema
>

export const UrlsCheckTrackingDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('An existing tracking domain name'),
          v.metadata({ examples: ['track.example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for checking the CNAME settings for a tracking domain'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }] }),
  ),
  v.metadata({ ref: 'UrlsCheckTrackingDomainRequest' }),
)

export type UrlsCheckTrackingDomainRequest = v.InferOutput<
  typeof UrlsCheckTrackingDomainRequestSchema
>

export const UrlsCheckTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsCheckTrackingDomainResponse = v.InferOutput<
  typeof UrlsCheckTrackingDomainResponseSchema
>

export const UrlsDeleteTrackingDomainRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.strictObject({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('An existing tracking domain name'),
          v.metadata({ examples: ['track.example.com'] }),
        ),
      }),
    ]),
    v.description('Request payload for deleting a tracking domain from your account'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }] }),
  ),
  v.metadata({ ref: 'UrlsDeleteTrackingDomainRequest' }),
)

export type UrlsDeleteTrackingDomainRequest = v.InferOutput<
  typeof UrlsDeleteTrackingDomainRequestSchema
>

export const UrlsDeleteTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsDeleteTrackingDomainResponse = v.InferOutput<
  typeof UrlsDeleteTrackingDomainResponseSchema
>

export const UrlsTrackingDomainsRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing tracking domains'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'UrlsTrackingDomainsRequest' }),
)

export type UrlsTrackingDomainsRequest = v.InferOutput<typeof UrlsTrackingDomainsRequestSchema>

export const UrlsTrackingDomainsResponseSchema = v.pipe(
  v.pipe(
    v.array(TrackingDomainSchema),
    v.description('Array of tracking domains and their status'),
  ),
  v.metadata({ ref: 'UrlsTrackingDomainsResponse' }),
)

export type UrlsTrackingDomainsResponse = v.InferOutput<typeof UrlsTrackingDomainsResponseSchema>

export const UsersInfoRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for retrieving user account information'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'UsersInfoRequest' }),
)

export type UsersInfoRequest = v.InferOutput<typeof UsersInfoRequestSchema>

export const UsersInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      username: v.pipe(v.string(), v.description('Username for SMTP authentication')),
      created_at: v.pipe(
        v.string(),
        v.description('Account creation date in UTC YYYY-MM-DD HH:MM:SS format'),
        v.metadata({ examples: ['2013-01-01 15:30:27'] }),
      ),
      public_id: v.pipe(v.string(), v.description('Unique permanent identifier for this user')),
      reputation: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('User reputation on scale 0-100, 75+ is generally good'),
      ),
      hourly_quota: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Maximum emails delivered per hour. Any emails beyond that will be accepted and queued for later delivery. Users with higher reputations will have higher hourly quotas',
        ),
      ),
      backlog: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of emails queued due to quota limits'),
      ),
      stats: v.pipe(
        v.object({
          today: StatsWindowSchema,
          last_7_days: StatsWindowSchema,
          last_30_days: StatsWindowSchema,
          last_60_days: StatsWindowSchema,
          last_90_days: StatsWindowSchema,
          all_time: StatsWindowSchema,
        }),
        v.description('Aggregate sending statistics across different time windows'),
      ),
    }),
    v.description('Authenticated user account information including sending stats'),
  ),
  v.metadata({ ref: 'UsersInfoResponse' }),
)

export type UsersInfoResponse = v.InferOutput<typeof UsersInfoResponseSchema>

export const UsersPing2RequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description(
      'Request payload for validating an API key with a ping (strict JSON parser version)',
    ),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'UsersPing2Request' }),
)

export type UsersPing2Request = v.InferOutput<typeof UsersPing2RequestSchema>

export const UsersPing2ResponseSchema = v.pipe(
  v.pipe(
    v.custom<{ PING: 'PONG!' }>(
      (input) =>
        typeof input === 'object' &&
        input !== null &&
        !Array.isArray(input) &&
        Object.keys(input).length === 1 &&
        Object.hasOwn(input, 'PING') &&
        Reflect.get(input, 'PING') === 'PONG!',
    ),
    v.description('Static JSON payload with PING: PONG!'),
  ),
  v.metadata({ ref: 'UsersPing2Response' }),
)

export type UsersPing2Response = v.InferOutput<typeof UsersPing2ResponseSchema>

export const UsersPingRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for validating an API key with a ping'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'UsersPingRequest' }),
)

export type UsersPingRequest = v.InferOutput<typeof UsersPingRequestSchema>

export const UsersPingResponseSchema = v.pipe(
  v.pipe(v.literal('PONG!'), v.description("The string 'PONG!'")),
  v.metadata({ ref: 'UsersPingResponse' }),
)

export type UsersPingResponse = v.InferOutput<typeof UsersPingResponseSchema>

export const UsersSendersRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for retrieving senders associated with this account'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'UsersSendersRequest' }),
)

export type UsersSendersRequest = v.InferOutput<typeof UsersSendersRequestSchema>

export const UsersSendersResponseSchema = v.pipe(
  v.pipe(
    v.array(SenderSchema),
    v.description('Array of sender information for each sending address used by the account'),
  ),
  v.metadata({ ref: 'UsersSendersResponse' }),
)

export type UsersSendersResponse = v.InferOutput<typeof UsersSendersResponseSchema>

export const WebhooksAddRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['url'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          url: v.pipe(v.string(), v.description('The URL to POST batches of events')),
          description: v.pipe(
            v.nullable(v.string()),
            v.description('An optional description of the webhook'),
          ),
          events: v.pipe(
            v.array(v.string()),
            v.description('Optional list of event types that will trigger the webhook'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for creating a new webhook.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'WebhooksAddRequest' }),
)

export type WebhooksAddRequest = v.InferOutput<typeof WebhooksAddRequestSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the webhook'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL where webhook events will be posted'),
      ),
      auth_key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The key used for webhook authentication'),
          v.metadata({ examples: ['gplJ8yWptFTqCoq5S1SHPA'] }),
        ),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional description of the webhook')),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description('Array of event types that will trigger the webhook'),
        v.metadata({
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
      ),
      created_at: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)),
        v.description('When the webhook was created (UTC YYYY-MM-DD HH:MM:SS.microseconds)'),
      ),
      last_sent_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))),
          v.description('When the last event was sent to this webhook (UTC YYYY-MM-DD HH:MM:SS)'),
        ),
      ),
      batches_sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of batches sent to this webhook'),
      ),
      events_sent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of events sent to this webhook'),
      ),
      last_error: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Last error message received when attempting to call the webhook'),
        ),
      ),
    }),
    v.description('Webhook configuration for receiving event notifications.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhooksAddResponseSchema = WebhookSchema

export type WebhooksAddResponse = v.InferOutput<typeof WebhooksAddResponseSchema>

export const WebhooksDeleteRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['id'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a webhook belonging to this account'),
          ),
        }),
      ),
    ]),
    v.description('Request payload for deleting a webhook.'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }] }),
  ),
  v.metadata({ ref: 'WebhooksDeleteRequest' }),
)

export type WebhooksDeleteRequest = v.InferOutput<typeof WebhooksDeleteRequestSchema>

export const WebhooksDeleteResponseSchema = WebhookSchema

export type WebhooksDeleteResponse = v.InferOutput<typeof WebhooksDeleteResponseSchema>

export const WebhooksInfoRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['id'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a webhook belonging to this account'),
          ),
        }),
      ),
    ]),
    v.description('Request payload for getting webhook info.'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }] }),
  ),
  v.metadata({ ref: 'WebhooksInfoRequest' }),
)

export type WebhooksInfoRequest = v.InferOutput<typeof WebhooksInfoRequestSchema>

export const WebhooksInfoResponseSchema = WebhookSchema

export type WebhooksInfoResponse = v.InferOutput<typeof WebhooksInfoResponseSchema>

export const WebhooksListRequestSchema = v.pipe(
  v.pipe(
    ApiKeySchema,
    v.description('Request payload for listing all webhooks'),
    v.metadata({ examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }] }),
  ),
  v.metadata({ ref: 'WebhooksListRequest' }),
)

export type WebhooksListRequest = v.InferOutput<typeof WebhooksListRequestSchema>

export const WebhooksListResponseSchema = v.pipe(
  v.pipe(v.array(WebhookSchema), v.description('Array of webhooks configured for the account')),
  v.metadata({ ref: 'WebhooksListResponse' }),
)

export type WebhooksListResponse = v.InferOutput<typeof WebhooksListResponseSchema>

export const WebhooksUpdateRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ApiKeySchema,
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['id', 'url'].every((key) => key in input)),
      ),
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a webhook belonging to this account'),
          ),
          url: v.pipe(v.string(), v.description('The URL to POST batches of events')),
          description: v.pipe(
            v.nullable(v.string()),
            v.description('An optional description of the webhook'),
          ),
          events: v.pipe(
            v.array(v.string()),
            v.description('Optional list of event types that will trigger the webhook'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ]),
    v.description('Request payload for updating an existing webhook.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'WebhooksUpdateRequest' }),
)

export type WebhooksUpdateRequest = v.InferOutput<typeof WebhooksUpdateRequestSchema>

export const WebhooksUpdateResponseSchema = WebhookSchema

export type WebhooksUpdateResponse = v.InferOutput<typeof WebhooksUpdateResponseSchema>

export const ExportNotFoundResponse = {
  description: 'Unknown export job',
  content: { 'application/json': { schema: resolver(ExportNotFoundErrorSchema) } },
}
export const IPInvalidCustomDnsResponse = {
  description: 'Invalid custom DNS configuration',
  content: { 'application/json': { schema: resolver(IPInvalidCustomDnsErrorSchema) } },
}
export const IPInvalidDeletePoolResponse = {
  description: 'Cannot delete default pool or non-empty pool',
  content: { 'application/json': { schema: resolver(IPInvalidDeletePoolErrorSchema) } },
}
export const IPInvalidEmptyDefaultPoolResponse = {
  description: 'Cannot leave default pool empty',
  content: { 'application/json': { schema: resolver(IPInvalidEmptyDefaultPoolErrorSchema) } },
}
export const IPNotFoundResponse = {
  description: 'Unknown dedicated IP',
  content: { 'application/json': { schema: resolver(IPNotFoundErrorSchema) } },
}
export const IPOrPoolNotFoundResponse = {
  description: 'Unknown IP or pool',
  content: { 'application/json': { schema: resolver(IPOrPoolNotFoundErrorSchema) } },
}
export const IPPoolNotFoundResponse = {
  description: 'Unknown IP pool',
  content: { 'application/json': { schema: resolver(IPPoolNotFoundErrorSchema) } },
}
export const InboundDomainNotFoundResponse = {
  description: 'Unknown inbound domain',
  content: { 'application/json': { schema: resolver(InboundDomainNotFoundErrorSchema) } },
}
export const InboundRouteNotFoundResponse = {
  description: 'Unknown inbound route',
  content: { 'application/json': { schema: resolver(InboundRouteNotFoundErrorSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Invalid or missing API key.',
  content: { 'application/json': { schema: resolver(InvalidKeyErrorSchema) } },
}
export const MctemplateInvalidVersionResponse = {
  description: 'Invalid mc_template_version parameter',
  content: { 'application/json': { schema: resolver(MctemplateInvalidVersionErrorSchema) } },
}
export const MctemplateNotFoundResponse = {
  description: 'Mailchimp template not found',
  content: { 'application/json': { schema: resolver(MctemplateNotFoundErrorSchema) } },
}
export const MessageNotFoundResponse = {
  description: 'Message not found',
  content: { 'application/json': { schema: resolver(MessageNotFoundErrorSchema) } },
}
export const MessageServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: resolver(MessageServiceUnavailableErrorSchema) } },
}
export const MessageSmsSubaccountNotFoundResponse = {
  description: 'Unknown subaccount for SMS message',
  content: { 'application/json': { schema: resolver(MessageSmsSubaccountNotFoundErrorSchema) } },
}
export const MessageSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: resolver(MessageSubaccountNotFoundErrorSchema) } },
}
export const MessageTemplateOrSubaccountNotFoundResponse = {
  description: 'Template or subaccount not found',
  content: {
    'application/json': {
      schema: resolver(
        v.union([
          v.pipe(ErrorSchema, v.description('Unknown_Template: Template not found')),
          v.pipe(ErrorSchema, v.description('Unknown_Subaccount: Subaccount not found')),
        ]),
      ),
    },
  },
}
export const MetadataNotFoundResponse = {
  description: 'Unknown metadata field',
  content: { 'application/json': { schema: resolver(MetadataNotFoundErrorSchema) } },
}
export const PaymentRequiredResponse = {
  description: 'A paid plan is required to use this feature.',
  content: { 'application/json': { schema: resolver(PaymentRequiredErrorSchema) } },
}
export const RejectEmailNotFoundResponse = {
  description: 'Email not found in rejection list or unknown subaccount',
  content: { 'application/json': { schema: resolver(RejectEmailNotFoundErrorSchema) } },
}
export const RejectPhoneNotFoundResponse = {
  description: 'Phone number not found in rejection list or unknown subaccount',
  content: { 'application/json': { schema: resolver(RejectPhoneNotFoundErrorSchema) } },
}
export const RejectSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: resolver(RejectSubaccountNotFoundErrorSchema) } },
}
export const RateLimitedResponse = {
  description: 'Request rate limit exceeded. Retry after a brief delay.',
  content: { 'application/json': { schema: resolver(RequestLimitExceededErrorSchema) } },
}
export const SenderCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified sender domain — please login to confirm deletion',
  content: { 'application/json': { schema: resolver(SenderCannotDeleteVerifiedErrorSchema) } },
}
export const SenderDomainNotFoundResponse = {
  description: 'Unknown sender domain',
  content: { 'application/json': { schema: resolver(SenderDomainNotFoundErrorSchema) } },
}
export const SenderNotFoundResponse = {
  description: 'Unknown sender',
  content: { 'application/json': { schema: resolver(SenderNotFoundErrorSchema) } },
}
export const ServerErrorResponse = {
  description: 'An unexpected internal server error occurred.',
  content: { 'application/json': { schema: resolver(ServerErrorSchema) } },
}
export const SubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: resolver(SubaccountNotFoundErrorSchema) } },
}
export const TagInvalidNameResponse = {
  description: 'Invalid tag name',
  content: { 'application/json': { schema: resolver(TagInvalidNameErrorSchema) } },
}
export const TemplateInvalidDataResponse = {
  description: 'Invalid template data',
  content: { 'application/json': { schema: resolver(TemplateInvalidDataErrorSchema) } },
}
export const TemplateNotFoundResponse = {
  description: 'Template not found',
  content: { 'application/json': { schema: resolver(TemplateNotFoundErrorSchema) } },
}
export const UrlCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified tracking domain — please login to confirm deletion',
  content: { 'application/json': { schema: resolver(UrlCannotDeleteVerifiedErrorSchema) } },
}
export const UrlInvalidDomainResponse = {
  description: 'Invalid tracking domain',
  content: { 'application/json': { schema: resolver(UrlInvalidDomainErrorSchema) } },
}
export const UrlNotFoundResponse = {
  description: 'Unknown tracking domain',
  content: { 'application/json': { schema: resolver(UrlNotFoundErrorSchema) } },
}
export const ValidationErrorResponse = {
  description: 'One or more request parameters failed validation.',
  content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
}
export const WebhookNotFoundResponse = {
  description: 'Unknown webhook',
  content: { 'application/json': { schema: resolver(WebhookNotFoundErrorSchema) } },
}
