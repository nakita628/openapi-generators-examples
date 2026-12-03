import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const ApiKeySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String.annotate({
      description: 'A valid Mandrill API key',
      jsonSchemaExamples: ['ONzNrsmbtNXoIKyfPmjnig'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['key'].includes(key))))
  .annotate({
    description: 'API key field included in request bodies.',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
  })
  .annotate({ identifier: 'ApiKey' })

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.String.annotate({ description: 'Status of the response, typically "error"' }),
    code: Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric error code' }),
    name: Schema.String.annotate({ description: 'Machine-friendly error name' }),
    message: Schema.String.annotate({ description: 'Human-readable error message' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'code', 'name', 'message'].includes(key)),
    ),
  )
  .annotate({
    description: 'Standard error payload returned on API errors.',
    jsonSchemaExamples: [
      {
        status: 'error',
        code: -100,
        name: 'GeneralError',
        message: 'An unknown error occurred processing your request. Please try again later.',
      },
    ],
  })
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ExportNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown export job',
  jsonSchemaExamples: [
    { status: 'error', code: 9, name: 'Unknown_Export', message: 'Unknown Export: abc123' },
  ],
}).annotate({ identifier: 'ExportNotFoundError' })

export type ExportNotFoundError = Schema.Schema.Type<typeof ExportNotFoundErrorSchema>

export const IPInvalidCustomDnsErrorSchema = ErrorSchema.annotate({
  description: 'Invalid custom DNS configuration',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 19,
      name: 'Invalid_CustomDNS',
      message:
        "The domain name is not configured for use as the dedicated IP's custom reverse DNS.",
    },
  ],
}).annotate({ identifier: 'IPInvalidCustomDnsError' })

export type IPInvalidCustomDnsError = Schema.Schema.Type<typeof IPInvalidCustomDnsErrorSchema>

export const IPInvalidDeletePoolErrorSchema = ErrorSchema.annotate({
  description: 'Cannot delete default pool or non-empty pool',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 17,
      name: 'Invalid_DeleteDefaultPool',
      message: 'You cannot delete your default pool',
    },
  ],
}).annotate({ identifier: 'IPInvalidDeletePoolError' })

export type IPInvalidDeletePoolError = Schema.Schema.Type<typeof IPInvalidDeletePoolErrorSchema>

export const IPInvalidEmptyDefaultPoolErrorSchema = ErrorSchema.annotate({
  description: 'Cannot leave default pool empty',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 16,
      name: 'Invalid_EmptyDefaultPool',
      message: 'You cannot remove the last IP from your default pool',
    },
  ],
}).annotate({ identifier: 'IPInvalidEmptyDefaultPoolError' })

export type IPInvalidEmptyDefaultPoolError = Schema.Schema.Type<
  typeof IPInvalidEmptyDefaultPoolErrorSchema
>

export const IPNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown dedicated IP',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 13,
      name: 'Unknown_IP',
      message: 'No dedicated IP with address 127.0.0.1',
    },
  ],
}).annotate({ identifier: 'IPNotFoundError' })

export type IPNotFoundError = Schema.Schema.Type<typeof IPNotFoundErrorSchema>

export const IPOrPoolNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown IP or pool',
  jsonSchemaExamples: [
    { status: 'error', code: 13, name: 'Unknown_IP', message: 'No dedicated IP or pool found' },
  ],
}).annotate({ identifier: 'IPOrPoolNotFoundError' })

export type IPOrPoolNotFoundError = Schema.Schema.Type<typeof IPOrPoolNotFoundErrorSchema>

export const IPPoolNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown IP pool',
  jsonSchemaExamples: [
    { status: 'error', code: 15, name: 'Unknown_Pool', message: 'No pool named main-pool' },
  ],
}).annotate({ identifier: 'IPPoolNotFoundError' })

export type IPPoolNotFoundError = Schema.Schema.Type<typeof IPPoolNotFoundErrorSchema>

export const InboundDomainNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown inbound domain',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 8,
      name: 'Unknown_InboundDomain',
      message: 'Unknown Inbound Domain: mandrill.com',
    },
  ],
}).annotate({ identifier: 'InboundDomainNotFoundError' })

export type InboundDomainNotFoundError = Schema.Schema.Type<typeof InboundDomainNotFoundErrorSchema>

export const InboundRouteNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown inbound route',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 22,
      name: 'Unknown_InboundRoute',
      message: 'No route exists with the id 1234',
    },
  ],
}).annotate({ identifier: 'InboundRouteNotFoundError' })

export type InboundRouteNotFoundError = Schema.Schema.Type<typeof InboundRouteNotFoundErrorSchema>

export const InvalidKeyErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(Schema.Literal('Invalid_Key')),
    code: Schema.optionalKey(Schema.Literal(401)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'The provided API key is not valid or is missing.',
    jsonSchemaExamples: [
      { status: 'error', code: 401, name: 'Invalid_Key', message: 'Invalid API key' },
    ],
  })
  .annotate({ identifier: 'InvalidKeyError' })

export type InvalidKeyError = Schema.Schema.Type<typeof InvalidKeyErrorSchema>

export const MctemplateInvalidVersionErrorSchema = ErrorSchema.annotate({
  description: 'Invalid mc_template_version parameter',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 400,
      name: 'Invalid_Version',
      message: 'mc_template_version must be either "draft" or "published"',
    },
  ],
}).annotate({ identifier: 'MctemplateInvalidVersionError' })

export type MctemplateInvalidVersionError = Schema.Schema.Type<
  typeof MctemplateInvalidVersionErrorSchema
>

export const MctemplateNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Mailchimp template not found',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 11,
      name: 'Unknown_Message',
      message: 'No Mailchimp template found with id 12345',
    },
  ],
}).annotate({ identifier: 'MctemplateNotFoundError' })

export type MctemplateNotFoundError = Schema.Schema.Type<typeof MctemplateNotFoundErrorSchema>

export const MessageNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Message not found',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 11,
      name: 'Unknown_Message',
      message: 'No message exists with the id McyuzyCS5M3bubeGPP-XVA',
    },
  ],
}).annotate({ identifier: 'MessageNotFoundError' })

export type MessageNotFoundError = Schema.Schema.Type<typeof MessageNotFoundErrorSchema>

export const MessageServiceUnavailableErrorSchema = ErrorSchema.annotate({
  description: 'Service unavailable',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: -2,
      name: 'ServiceUnavailable',
      message: 'Service Temporarily Unavailable',
    },
  ],
}).annotate({ identifier: 'MessageServiceUnavailableError' })

export type MessageServiceUnavailableError = Schema.Schema.Type<
  typeof MessageServiceUnavailableErrorSchema
>

export const MessageSmsSubaccountNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown subaccount for SMS message',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
}).annotate({ identifier: 'MessageSmsSubaccountNotFoundError' })

export type MessageSmsSubaccountNotFoundError = Schema.Schema.Type<
  typeof MessageSmsSubaccountNotFoundErrorSchema
>

export const MessageSubaccountNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown subaccount',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
}).annotate({ identifier: 'MessageSubaccountNotFoundError' })

export type MessageSubaccountNotFoundError = Schema.Schema.Type<
  typeof MessageSubaccountNotFoundErrorSchema
>

export const MessageTemplateOrSubaccountNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Template or subaccount not found',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 5,
      name: 'Unknown_Template',
      message: 'No such template "MyTemplate"',
    },
  ],
}).annotate({ identifier: 'MessageTemplateOrSubaccountNotFoundError' })

export type MessageTemplateOrSubaccountNotFoundError = Schema.Schema.Type<
  typeof MessageTemplateOrSubaccountNotFoundErrorSchema
>

export const MetadataNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown metadata field',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 24,
      name: 'Unknown_MetadataField',
      message: 'Invalid metadata field name: group_id',
    },
  ],
}).annotate({ identifier: 'MetadataNotFoundError' })

export type MetadataNotFoundError = Schema.Schema.Type<typeof MetadataNotFoundErrorSchema>

export const PaymentRequiredErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(Schema.Literal('PaymentRequired')),
    code: Schema.optionalKey(Schema.Literal(10)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'The account does not have the required paid plan or billing status to perform this action.',
    jsonSchemaExamples: [
      {
        status: 'error',
        code: 10,
        name: 'PaymentRequired',
        message: 'Email scheduling is only available for accounts with a positive balance.',
      },
    ],
  })
  .annotate({ identifier: 'PaymentRequiredError' })

export type PaymentRequiredError = Schema.Schema.Type<typeof PaymentRequiredErrorSchema>

export const RejectEmailNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Email not found in rejection list or unknown subaccount',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 4,
      name: 'Invalid_Reject',
      message: 'Email address is not in the rejection list and is not invalid',
    },
  ],
}).annotate({ identifier: 'RejectEmailNotFoundError' })

export type RejectEmailNotFoundError = Schema.Schema.Type<typeof RejectEmailNotFoundErrorSchema>

export const RejectPhoneNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Phone number not found in rejection list or unknown subaccount',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 4,
      name: 'Invalid_Reject',
      message: 'Phone number is not in the rejection list',
    },
  ],
}).annotate({ identifier: 'RejectPhoneNotFoundError' })

export type RejectPhoneNotFoundError = Schema.Schema.Type<typeof RejectPhoneNotFoundErrorSchema>

export const RejectSubaccountNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown subaccount',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
}).annotate({ identifier: 'RejectSubaccountNotFoundError' })

export type RejectSubaccountNotFoundError = Schema.Schema.Type<
  typeof RejectSubaccountNotFoundErrorSchema
>

export const RequestLimitExceededErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(Schema.Literal('RequestLimitExceeded')),
    code: Schema.optionalKey(Schema.Literal(429)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'The request has been rate-limited. Slow down and retry after a brief delay.',
    jsonSchemaExamples: [
      {
        status: 'error',
        code: 429,
        name: 'RequestLimitExceeded',
        message: 'Too Many Requests attempted recently',
      },
    ],
  })
  .annotate({ identifier: 'RequestLimitExceededError' })

export type RequestLimitExceededError = Schema.Schema.Type<typeof RequestLimitExceededErrorSchema>

export const SenderCannotDeleteVerifiedErrorSchema = ErrorSchema.annotate({
  description: 'Cannot delete verified sender domain',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 28,
      name: 'Invalid_Verified_Domain',
      message:
        'Cannot delete verified domain "example.com" via API - please login to confirm deletion',
    },
  ],
}).annotate({ identifier: 'SenderCannotDeleteVerifiedError' })

export type SenderCannotDeleteVerifiedError = Schema.Schema.Type<
  typeof SenderCannotDeleteVerifiedErrorSchema
>

export const SenderDomainNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown sender domain',
  jsonSchemaExamples: [
    { status: 'error', code: 8, name: 'Unknown_Domain', message: 'No such domain "example.com"' },
  ],
}).annotate({ identifier: 'SenderDomainNotFoundError' })

export type SenderDomainNotFoundError = Schema.Schema.Type<typeof SenderDomainNotFoundErrorSchema>

export const SenderNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown sender',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 2,
      name: 'Unknown_Sender',
      message: 'No such sender "example@mandrill.com"',
    },
  ],
}).annotate({ identifier: 'SenderNotFoundError' })

export type SenderNotFoundError = Schema.Schema.Type<typeof SenderNotFoundErrorSchema>

export const ServerErrorSchema = ErrorSchema.annotate({
  description: 'An unexpected internal server error occurred.',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: -1,
      name: 'GeneralError',
      message: 'An unknown error occurred processing your request. Please try again later.',
    },
  ],
}).annotate({ identifier: 'ServerError' })

export type ServerError = Schema.Schema.Type<typeof ServerErrorSchema>

export const SubaccountNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown subaccount',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 12,
      name: 'Unknown_Subaccount',
      message: 'No subaccount exists with the id customer-123',
    },
  ],
}).annotate({ identifier: 'SubaccountNotFoundError' })

export type SubaccountNotFoundError = Schema.Schema.Type<typeof SubaccountNotFoundErrorSchema>

export const TagInvalidNameErrorSchema = ErrorSchema.annotate({
  description: 'Invalid tag name',
  jsonSchemaExamples: [
    { status: 'error', code: 1, name: 'Invalid_Tag_Name', message: 'no such tag "mytag"' },
  ],
}).annotate({ identifier: 'TagInvalidNameError' })

export type TagInvalidNameError = Schema.Schema.Type<typeof TagInvalidNameErrorSchema>

export const TemplateInvalidDataErrorSchema = ErrorSchema.annotate({
  description: 'Invalid template data',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 6,
      name: 'Invalid_Template',
      message: 'A template with name "MyTemplate" already exists',
    },
  ],
}).annotate({ identifier: 'TemplateInvalidDataError' })

export type TemplateInvalidDataError = Schema.Schema.Type<typeof TemplateInvalidDataErrorSchema>

export const TemplateNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Template not found',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 5,
      name: 'Unknown_Template',
      message: 'No such template "MyTemplate"',
    },
  ],
}).annotate({ identifier: 'TemplateNotFoundError' })

export type TemplateNotFoundError = Schema.Schema.Type<typeof TemplateNotFoundErrorSchema>

export const UrlCannotDeleteVerifiedErrorSchema = ErrorSchema.annotate({
  description: 'Cannot delete verified tracking domain',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 29,
      name: 'Invalid_Verified_TrackingDomain',
      message:
        'Cannot delete verified tracking domain "track.example.com" via API - please login to confirm deletion',
    },
  ],
}).annotate({ identifier: 'UrlCannotDeleteVerifiedError' })

export type UrlCannotDeleteVerifiedError = Schema.Schema.Type<
  typeof UrlCannotDeleteVerifiedErrorSchema
>

export const UrlInvalidDomainErrorSchema = ErrorSchema.annotate({
  description: 'Invalid tracking domain',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 400,
      name: 'MC_Exception_InvalidTrackingDomain',
      message: "'invalid.example.com' contains characters that violate RFC-5321",
    },
  ],
}).annotate({ identifier: 'UrlInvalidDomainError' })

export type UrlInvalidDomainError = Schema.Schema.Type<typeof UrlInvalidDomainErrorSchema>

export const UrlNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown tracking domain',
  jsonSchemaExamples: [
    {
      status: 'error',
      code: 21,
      name: 'Unknown_TrackingDomain',
      message: "No tracking domain exists with the name 'track.example.com'",
    },
  ],
}).annotate({ identifier: 'UrlNotFoundError' })

export type UrlNotFoundError = Schema.Schema.Type<typeof UrlNotFoundErrorSchema>

export const ValidationErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({ name: Schema.optionalKey(Schema.Literal('ValidationError')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'One or more request parameters failed validation.',
    jsonSchemaExamples: [
      {
        status: 'error',
        code: -2,
        name: 'ValidationError',
        message: 'Validation error: {\\"email\\":\\"Not a valid email address\\"}',
      },
    ],
  })
  .annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const WebhookNotFoundErrorSchema = ErrorSchema.annotate({
  description: 'Unknown webhook',
  jsonSchemaExamples: [
    { status: 'error', code: 3, name: 'Unknown_Webhook', message: 'Unknown hook ID 15' },
  ],
}).annotate({ identifier: 'WebhookNotFoundError' })

export type WebhookNotFoundError = Schema.Schema.Type<typeof WebhookNotFoundErrorSchema>

export const MergeVarSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Merge variable name (case-insensitive, may not start with _)',
      jsonSchemaExamples: ['merge1'],
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content value for the merge variable',
      jsonSchemaExamples: ['merge1 content'],
    }),
  ),
})
  .annotate({ description: 'Merge variable for template content injection' })
  .annotate({ identifier: 'MergeVar' })

export type MergeVar = Schema.Schema.Type<typeof MergeVarSchema>

export const SenderSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: "The sender's email address",
      jsonSchemaExamples: ['sender.example@mandrillapp.com'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'UTC timestamp when first seen',
      jsonSchemaExamples: ['2013-01-01 15:30:27'],
    }),
  ),
  sent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total messages sent by this sender',
    }),
  ),
  hard_bounces: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of hard bounces by this sender',
    }),
  ),
  soft_bounces: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of soft bounces by this sender',
    }),
  ),
  rejects: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of rejected messages by this sender',
    }),
  ),
  complaints: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of spam complaints for this sender',
    }),
  ),
  unsubs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unsubscribe requests for this sender',
    }),
  ),
  opens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of times messages by this sender have been opened',
    }),
  ),
  clicks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of tracked URL clicks by this sender',
    }),
  ),
  unique_clicks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique clicks for emails sent by this sender',
    }),
  ),
  unique_opens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique opens for emails sent by this sender',
    }),
  ),
})
  .annotate({ description: 'Information about a sending address used by the account.' })
  .annotate({ identifier: 'Sender' })

export type Sender = Schema.Schema.Type<typeof SenderSchema>

export const StatsWindowSchema = Schema.StructWithRest(
  Schema.Struct({
    sent: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of emails sent' }),
    ),
    hard_bounces: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of emails that hard bounced',
      }),
    ),
    soft_bounces: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of emails that soft bounced',
      }),
    ),
    rejects: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of emails rejected' }),
    ),
    complaints: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of spam complaints' }),
    ),
    unsubs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of unsubscribe requests',
      }),
    ),
    opens: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times emails were opened',
      }),
    ),
    unique_opens: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of unique opens' }),
    ),
    clicks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of tracked URL clicks' }),
    ),
    unique_clicks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of unique clicks' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'sent',
          'hard_bounces',
          'soft_bounces',
          'rejects',
          'complaints',
          'unsubs',
          'opens',
          'unique_opens',
          'clicks',
          'unique_clicks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Aggregate sending statistics for a time window' })
  .annotate({ identifier: 'StatsWindow' })

export type StatsWindow = Schema.Schema.Type<typeof StatsWindowSchema>

export const AllowlistsAddRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'An email address to add to the allowlist',
        jsonSchemaExamples: ['user@example.com'],
      }),
      comment: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'An optional description of why the email was added to the allowlist',
          jsonSchemaExamples: ['Internal support address'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'comment'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding an email to the allowlist',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        comment: 'Internal support address',
      },
    ],
  })
  .annotate({ identifier: 'AllowlistsAddRequest' })

export type AllowlistsAddRequest = Schema.Schema.Type<typeof AllowlistsAddRequestSchema>

export const AllowlistsAddResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'The email address you provided',
      jsonSchemaExamples: ['user@example.com'],
    }),
    added: Schema.Boolean.annotate({
      description: 'Whether the operation succeeded',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'added'].includes(key)),
    ),
  )
  .annotate({
    description: 'Response for adding an email to the allowlist',
    jsonSchemaExamples: [{ email: 'user@example.com', added: true }],
  })
  .annotate({ identifier: 'AllowlistsAddResponse' })

export type AllowlistsAddResponse = Schema.Schema.Type<typeof AllowlistsAddResponseSchema>

export const AllowlistsDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The email address to remove from the allowlist',
        jsonSchemaExamples: ['user@example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for removing an email from the allowlist',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com' }],
  })
  .annotate({ identifier: 'AllowlistsDeleteRequest' })

export type AllowlistsDeleteRequest = Schema.Schema.Type<typeof AllowlistsDeleteRequestSchema>

export const AllowlistsDeleteResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'The email address that was removed from the allowlist',
      jsonSchemaExamples: ['user@example.com'],
    }),
    deleted: Schema.Boolean.annotate({
      description: 'Whether the address was deleted successfully',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'deleted'].includes(key)),
    ),
  )
  .annotate({
    description: 'Response for removing an email from the allowlist',
    jsonSchemaExamples: [{ email: 'user@example.com', deleted: true }],
  })
  .annotate({ identifier: 'AllowlistsDeleteResponse' })

export type AllowlistsDeleteResponse = Schema.Schema.Type<typeof AllowlistsDeleteResponseSchema>

export const AllowlistsListRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional email address or prefix to search by',
          jsonSchemaExamples: ['user'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for retrieving the allowlist',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user' }],
  })
  .annotate({ identifier: 'AllowlistsListRequest' })

export type AllowlistsListRequest = Schema.Schema.Type<typeof AllowlistsListRequestSchema>

export const AllowlistsListResponseSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The email address that is allowlisted',
        jsonSchemaExamples: ['user@example.com'],
      }),
      detail: Schema.String.annotate({
        description: 'A description of why the email was allowlisted',
        jsonSchemaExamples: ['Internal support address'],
      }),
      created_at: Schema.String.check(
        Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
      ).annotate({
        description: 'When the email was added to the allowlist',
        jsonSchemaExamples: ['2013-01-01 15:30:32'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'detail', 'created_at'].includes(key)),
    ),
  ),
)
  .annotate({
    description: 'Response containing up to 1000 allowlist entries',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'AllowlistsListResponse' })

export type AllowlistsListResponse = Schema.Schema.Type<typeof AllowlistsListResponseSchema>

export const ExportsActivityRequestSchema = Schema.Struct({
  key: ApiKeySchema,
  notify_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Optional email address to notify when the export job has finished',
      jsonSchemaExamples: ['admin@example.com'],
    }),
  ),
  date_from: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)).annotate({
      description: 'Start date as a UTC string in YYYY-MM-DD HH:MM:SS format',
      jsonSchemaExamples: ['2013-01-01 12:53:01'],
    }),
  ),
  date_to: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)).annotate({
      description: 'End date as a UTC string in YYYY-MM-DD HH:MM:SS format',
      jsonSchemaExamples: ['2013-01-06 13:42:18'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'A tag name', jsonSchemaExamples: ['example-tag'] }),
    ).annotate({
      description:
        'Array of tag names to narrow the export to; will match messages that contain ANY of the tags',
      jsonSchemaExamples: [['example-tag']],
    }),
  ),
  senders: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'A sender email address',
        jsonSchemaExamples: ['test@example.com'],
      }),
    ).annotate({
      description: 'Array of sender email addresses to narrow the export to',
      jsonSchemaExamples: [['test@example.com']],
    }),
  ),
  states: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['sent', 'rejected', 'bounced', 'soft-bounced', 'spam', 'unsub']).annotate({
        description: 'A message state',
      }),
    ).annotate({
      description:
        'Array of message states to narrow the export to; messages with ANY of the states will be included',
      jsonSchemaExamples: [['sent']],
    }),
  ),
  api_keys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'An API key associated with your account',
        jsonSchemaExamples: ['ONzNrsmbtNXoIKyfPmjnig'],
      }),
    ).annotate({
      description:
        'Array of API keys to narrow the export to; messages sent with ANY of the keys will be included',
      jsonSchemaExamples: [['ONzNrsmbtNXoIKyfPmjnig']],
    }),
  ),
})
  .annotate({
    description: 'Request parameters for exporting activity history with optional filters',
  })
  .annotate({ identifier: 'ExportsActivityRequest' })

export type ExportsActivityRequest = Schema.Schema.Type<typeof ExportsActivityRequestSchema>

export const ExportSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)).annotate({
    description: 'Unique identifier for this export job',
    jsonSchemaExamples: ['2013-01-01 12:20:28.13842'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
  ).annotate({
    description: 'Date and time the export job was created in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2013-01-01 12:30:28'],
  }),
  type: Schema.Literals(['reject', 'whitelist', 'allowlist', 'activity']).annotate({
    description: 'Type of export job',
    jsonSchemaExamples: ['reject'],
  }),
  finished_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
    ).annotate({
      description:
        'Date and time the export job finished in UTC YYYY-MM-DD HH:MM:SS format, or null if not finished',
      jsonSchemaExamples: ['2013-01-01 12:35:28'],
    }),
  ),
  state: Schema.Literals(['waiting', 'working', 'complete', 'error']).annotate({
    description: 'Current state of the export job',
    jsonSchemaExamples: ['waiting'],
  }),
  result_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'URL to download the export results when job is complete, or null if not ready',
      jsonSchemaExamples: ['https://example.com/export-results.zip'],
    }),
  ),
})
  .annotate({
    description: 'Export job information including status and download URL when complete',
  })
  .annotate({ identifier: 'Export' })

export type Export = Schema.Schema.Type<typeof ExportSchema>

export const ExportsActivityResponseSchema = ExportSchema

export type ExportsActivityResponse = Schema.Schema.Type<typeof ExportsActivityResponseSchema>

export const ExportsAllowlistRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      notify_email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'Optional email address to notify when the export job has finished',
          jsonSchemaExamples: ['admin@example.com'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['notify_email'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for exporting the rejection allowlist',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  })
  .annotate({ identifier: 'ExportsAllowlistRequest' })

export type ExportsAllowlistRequest = Schema.Schema.Type<typeof ExportsAllowlistRequestSchema>

export const ExportsAllowlistResponseSchema = ExportSchema

export type ExportsAllowlistResponse = Schema.Schema.Type<typeof ExportsAllowlistResponseSchema>

export const ExportsInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'Export job identifier',
        jsonSchemaExamples: ['2013-01-01 12:20:28.13842'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for retrieving export job information',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '2013-01-01 12:20:28.13842' }],
  })
  .annotate({ identifier: 'ExportsInfoRequest' })

export type ExportsInfoRequest = Schema.Schema.Type<typeof ExportsInfoRequestSchema>

export const ExportsInfoResponseSchema = ExportSchema

export type ExportsInfoResponse = Schema.Schema.Type<typeof ExportsInfoResponseSchema>

export const ExportsListRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing export jobs',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'ExportsListRequest' })

export type ExportsListRequest = Schema.Schema.Type<typeof ExportsListRequestSchema>

export const ExportsListResponseSchema = Schema.Array(ExportSchema)
  .annotate({ description: 'List of export jobs for the account' })
  .annotate({ identifier: 'ExportsListResponse' })

export type ExportsListResponse = Schema.Schema.Type<typeof ExportsListResponseSchema>

export const ExportsRejectsRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      notify_email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'Optional email address to notify when the export job has finished',
          jsonSchemaExamples: ['admin@example.com'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['notify_email'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for exporting the rejection blacklist',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  })
  .annotate({ identifier: 'ExportsRejectsRequest' })

export type ExportsRejectsRequest = Schema.Schema.Type<typeof ExportsRejectsRequestSchema>

export const ExportsRejectsResponseSchema = ExportSchema

export type ExportsRejectsResponse = Schema.Schema.Type<typeof ExportsRejectsResponseSchema>

export const ExportsWhitelistRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      notify_email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'Optional email address to notify when the export job has finished',
          jsonSchemaExamples: ['admin@example.com'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['notify_email'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for exporting the rejection allowlist (legacy endpoint)',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  })
  .annotate({ identifier: 'ExportsWhitelistRequest' })

export type ExportsWhitelistRequest = Schema.Schema.Type<typeof ExportsWhitelistRequestSchema>

export const ExportsWhitelistResponseSchema = ExportSchema

export type ExportsWhitelistResponse = Schema.Schema.Type<typeof ExportsWhitelistResponseSchema>

export const IPsCancelWarmupRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      ip: Schema.String.annotate({
        description: 'A dedicated IP address',
        jsonSchemaExamples: ['127.0.0.1'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ip'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for cancelling the warmup process for a dedicated IP',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })
  .annotate({ identifier: 'IPsCancelWarmupRequest' })

export type IPsCancelWarmupRequest = Schema.Schema.Type<typeof IPsCancelWarmupRequestSchema>

export const IPsWarmupStatusSchema = Schema.Struct({
  warming_up: Schema.Boolean.annotate({
    description: 'Whether the IP is currently in warmup mode',
    jsonSchemaExamples: [true],
  }),
  start_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The start time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
      jsonSchemaExamples: ['2013-03-01 12:00:01'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The end date and time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
      jsonSchemaExamples: ['2013-03-31 12:00:01'],
    }),
  ),
})
  .annotate({
    description: "Information about an IP's warmup status and schedule",
    jsonSchemaExamples: [
      { warming_up: true, start_at: '2013-03-01 12:00:01', end_at: '2013-03-31 12:00:01' },
    ],
  })
  .annotate({ identifier: 'IPsWarmupStatus' })

export type IPsWarmupStatus = Schema.Schema.Type<typeof IPsWarmupStatusSchema>

export const IPSchema = Schema.Struct({
  ip: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ).annotate({ description: 'The IP address (IPv4)', jsonSchemaExamples: ['127.0.0.1'] }),
  created_at: Schema.String.annotate({
    description:
      'The date and time that the dedicated IP was created as a UTC string in YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2013-01-01 15:50:21'],
  }),
  pool: Schema.String.annotate({
    description: 'The name of the pool that this dedicated IP belongs to',
    jsonSchemaExamples: ['Main Pool'],
  }),
  domain: Schema.String.annotate({
    description: 'The domain name (reverse DNS) of this dedicated IP',
    jsonSchemaExamples: ['mail1.example.mandrillapp.com'],
  }),
  custom_dns: Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description: 'Whether custom DNS has been configured for this IP',
      jsonSchemaExamples: [true],
    }),
    valid: Schema.Boolean.annotate({
      description: "Whether the IP's custom DNS is currently valid",
      jsonSchemaExamples: [true],
    }),
    error: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "If the IP's custom DNS is invalid, this will include details about the error",
        jsonSchemaExamples: [null],
      }),
    ),
  }).annotate({ description: "Information about the IP's custom DNS configuration" }),
  warmup: IPsWarmupStatusSchema.annotate({
    description: "Information about the IP's warmup status",
  }),
})
  .annotate({
    description:
      'Information about a dedicated IP address including warmup status and custom DNS configuration',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'IP' })

export type IP = Schema.Schema.Type<typeof IPSchema>

export const IPsCancelWarmupResponseSchema = IPSchema

export type IPsCancelWarmupResponse = Schema.Schema.Type<typeof IPsCancelWarmupResponseSchema>

export const IPsCheckCustomDnsRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      ip: Schema.String.annotate({
        description: 'A dedicated IP address',
        jsonSchemaExamples: ['127.0.0.1'],
      }),
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({ description: 'The domain name to test', jsonSchemaExamples: ['example.com'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['ip', 'domain'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Request payload for testing whether a domain name is valid for use as the custom reverse DNS for a dedicated IP',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
  })
  .annotate({ identifier: 'IPsCheckCustomDnsRequest' })

export type IPsCheckCustomDnsRequest = Schema.Schema.Type<typeof IPsCheckCustomDnsRequestSchema>

export const IPsCheckCustomDnsResponseSchema = Schema.Struct({
  valid: Schema.Boolean.annotate({
    description:
      'Whether the domain name has a correctly-configured A record pointing to the IP address',
    jsonSchemaExamples: [true],
  }),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "If valid is false, this will contain details about why the domain's A record is incorrect",
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description: 'Validation results for custom DNS domain configuration',
    jsonSchemaExamples: [{ valid: true, error: null }],
  })
  .annotate({ identifier: 'IPsCheckCustomDnsResponse' })

export type IPsCheckCustomDnsResponse = Schema.Schema.Type<typeof IPsCheckCustomDnsResponseSchema>

export const IPsCreatePoolRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      pool: Schema.String.annotate({
        description: 'The name of a pool to create',
        jsonSchemaExamples: ['New Pool'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['pool'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for creating a dedicated IP pool',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'New Pool' }],
  })
  .annotate({ identifier: 'IPsCreatePoolRequest' })

export type IPsCreatePoolRequest = Schema.Schema.Type<typeof IPsCreatePoolRequestSchema>

export const IPsPoolSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: "This pool's name",
    jsonSchemaExamples: ['Main Pool'],
  }),
  created_at: Schema.String.annotate({
    description:
      'The date and time that this pool was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2013-01-01 12:15:12'],
  }),
  ips: Schema.Array(IPSchema).annotate({ description: 'The dedicated IPs in this pool' }),
})
  .annotate({
    description: 'Information about a dedicated IP pool including all IPs in the pool',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'IPsPool' })

export type IPsPool = Schema.Schema.Type<typeof IPsPoolSchema>

export const IPsCreatePoolResponseSchema = IPsPoolSchema

export type IPsCreatePoolResponse = Schema.Schema.Type<typeof IPsCreatePoolResponseSchema>

export const IPsDeletePoolRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      pool: Schema.String.annotate({
        description: 'The name of a pool to delete',
        jsonSchemaExamples: ['Main Pool'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['pool'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a dedicated IP pool',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }],
  })
  .annotate({ identifier: 'IPsDeletePoolRequest' })

export type IPsDeletePoolRequest = Schema.Schema.Type<typeof IPsDeletePoolRequestSchema>

export const IPsDeletePoolResponseSchema = Schema.Struct({
  pool: Schema.String.annotate({
    description: 'The name of the pool that was deleted',
    jsonSchemaExamples: ['Test Pool'],
  }),
  deleted: Schema.Boolean.annotate({
    description: 'Whether the pool was successfully deleted',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({
    description: 'Response for dedicated IP pool deletion operation',
    jsonSchemaExamples: [{ pool: 'Test Pool', deleted: true }],
  })
  .annotate({ identifier: 'IPsDeletePoolResponse' })

export type IPsDeletePoolResponse = Schema.Schema.Type<typeof IPsDeletePoolResponseSchema>

export const IPsDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      ip: Schema.String.annotate({
        description: 'The dedicated IP to remove from your account',
        jsonSchemaExamples: ['127.0.0.1'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ip'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a dedicated IP',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })
  .annotate({ identifier: 'IPsDeleteRequest' })

export type IPsDeleteRequest = Schema.Schema.Type<typeof IPsDeleteRequestSchema>

export const IPsDeleteResponseSchema = Schema.Struct({
  ip: Schema.String.annotate({
    description: 'The IP address that was deleted',
    jsonSchemaExamples: ['127.0.0.1'],
  }),
  deleted: Schema.Boolean.annotate({
    description: 'Whether the IP was successfully deleted',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({
    description: 'Response for dedicated IP deletion operation',
    jsonSchemaExamples: [{ ip: '127.0.0.1', deleted: true }],
  })
  .annotate({ identifier: 'IPsDeleteResponse' })

export type IPsDeleteResponse = Schema.Schema.Type<typeof IPsDeleteResponseSchema>

export const IPsInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      ip: Schema.String.annotate({
        description: 'A dedicated IP address',
        jsonSchemaExamples: ['127.0.0.1'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ip'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for retrieving information about a single dedicated IP',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })
  .annotate({ identifier: 'IPsInfoRequest' })

export type IPsInfoRequest = Schema.Schema.Type<typeof IPsInfoRequestSchema>

export const IPsInfoResponseSchema = IPSchema

export type IPsInfoResponse = Schema.Schema.Type<typeof IPsInfoResponseSchema>

export const IPsListPoolsRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing dedicated IP pools',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'IPsListPoolsRequest' })

export type IPsListPoolsRequest = Schema.Schema.Type<typeof IPsListPoolsRequestSchema>

export const IPsListPoolsResponseSchema = Schema.Array(IPsPoolSchema)
  .annotate({ description: 'Array of dedicated IP pool information' })
  .annotate({ identifier: 'IPsListPoolsResponse' })

export type IPsListPoolsResponse = Schema.Schema.Type<typeof IPsListPoolsResponseSchema>

export const IPsListRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing dedicated IPs',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'IPsListRequest' })

export type IPsListRequest = Schema.Schema.Type<typeof IPsListRequestSchema>

export const IPsListResponseSchema = Schema.Array(IPSchema)
  .annotate({ description: 'Array of dedicated IP information' })
  .annotate({ identifier: 'IPsListResponse' })

export type IPsListResponse = Schema.Schema.Type<typeof IPsListResponseSchema>

export const IPsPoolInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      pool: Schema.String.annotate({
        description: 'A pool name',
        jsonSchemaExamples: ['Main Pool'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['pool'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for describing a single dedicated IP pool',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }],
  })
  .annotate({ identifier: 'IPsPoolInfoRequest' })

export type IPsPoolInfoRequest = Schema.Schema.Type<typeof IPsPoolInfoRequestSchema>

export const IPsPoolInfoResponseSchema = IPsPoolSchema

export type IPsPoolInfoResponse = Schema.Schema.Type<typeof IPsPoolInfoResponseSchema>

export const IPsProvisionRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      warmup: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to enable warmup mode for the IP',
          jsonSchemaExamples: [false],
        }),
      ),
      pool: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The ID of the pool to add the dedicated IP to, or null to use your account's default pool",
          jsonSchemaExamples: ['Main Pool'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['warmup', 'pool'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for provisioning an additional dedicated IP',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', warmup: false, pool: 'Main Pool' }],
  })
  .annotate({ identifier: 'IPsProvisionRequest' })

export type IPsProvisionRequest = Schema.Schema.Type<typeof IPsProvisionRequestSchema>

export const IPsProvisionResponseSchema = Schema.Struct({
  requested_at: Schema.String.check(
    Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)?$/),
  ).annotate({
    description:
      'The date and time that the request was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS[.fraction] format',
    jsonSchemaExamples: ['2013-01-01 01:52:21.123456'],
  }),
})
  .annotate({
    description: 'Response for dedicated IP provisioning request',
    jsonSchemaExamples: [{ requested_at: '2013-01-01 01:52:21.123456' }],
  })
  .annotate({ identifier: 'IPsProvisionResponse' })

export type IPsProvisionResponse = Schema.Schema.Type<typeof IPsProvisionResponseSchema>

export const IPsSetCustomDnsRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      ip: Schema.String.annotate({
        description: 'A dedicated IP address',
        jsonSchemaExamples: ['127.0.0.1'],
      }),
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: "A domain name to set as the dedicated IP's custom DNS name",
        jsonSchemaExamples: ['example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['ip', 'domain'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for configuring the custom DNS name for a dedicated IP',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
  })
  .annotate({ identifier: 'IPsSetCustomDnsRequest' })

export type IPsSetCustomDnsRequest = Schema.Schema.Type<typeof IPsSetCustomDnsRequestSchema>

export const IPsSetCustomDnsResponseSchema = IPSchema

export type IPsSetCustomDnsResponse = Schema.Schema.Type<typeof IPsSetCustomDnsResponseSchema>

export const IPsSetPoolRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      ip: Schema.String.annotate({
        description: 'A dedicated IP address',
        jsonSchemaExamples: ['127.0.0.1'],
      }),
      pool: Schema.String.annotate({
        description: 'The name of the new pool to add the dedicated IP to',
        jsonSchemaExamples: ['Main Pool'],
      }),
      create_pool: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to create the pool if it does not exist; if false and the pool does not exist, an Unknown_Pool will be thrown',
          jsonSchemaExamples: [false],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ip', 'pool', 'create_pool'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for moving a dedicated IP to a different pool',
    jsonSchemaExamples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', pool: 'Main Pool', create_pool: false },
    ],
  })
  .annotate({ identifier: 'IPsSetPoolRequest' })

export type IPsSetPoolRequest = Schema.Schema.Type<typeof IPsSetPoolRequestSchema>

export const IPsSetPoolResponseSchema = IPSchema

export type IPsSetPoolResponse = Schema.Schema.Type<typeof IPsSetPoolResponseSchema>

export const IPsStartWarmupRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      ip: Schema.String.annotate({
        description: 'A dedicated IP address',
        jsonSchemaExamples: ['127.0.0.1'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ip'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for beginning the warmup process for a dedicated IP',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  })
  .annotate({ identifier: 'IPsStartWarmupRequest' })

export type IPsStartWarmupRequest = Schema.Schema.Type<typeof IPsStartWarmupRequestSchema>

export const IPsStartWarmupResponseSchema = IPSchema

export type IPsStartWarmupResponse = Schema.Schema.Type<typeof IPsStartWarmupResponseSchema>

export const InboundAddDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'A domain name for inbound email delivery',
        jsonSchemaExamples: ['inbound.example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding an inbound domain',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })
  .annotate({ identifier: 'InboundAddDomainRequest' })

export type InboundAddDomainRequest = Schema.Schema.Type<typeof InboundAddDomainRequestSchema>

export const InboundDomainSchema = Schema.StructWithRest(
  Schema.Struct({
    domain: Schema.String.annotate({
      description: 'The inbound domain name',
      jsonSchemaExamples: ['inbound.example.com'],
    }),
    created_at: Schema.String.check(
      Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/),
    ).annotate({
      description:
        'When the domain was added to the account (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
      jsonSchemaExamples: ['2025-08-29 18:47:58.03116'],
    }),
    valid_mx: Schema.Boolean.annotate({
      description: 'Whether the MX records are properly configured for inbound delivery',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['domain', 'created_at', 'valid_mx'].includes(key)),
    ),
  )
  .annotate({
    description: 'Inbound email domain configuration and status',
    jsonSchemaExamples: [
      { domain: 'inbound.example.com', created_at: '2025-08-29 18:47:58.03116', valid_mx: true },
    ],
  })
  .annotate({ identifier: 'InboundDomain' })

export type InboundDomain = Schema.Schema.Type<typeof InboundDomainSchema>

export const InboundAddDomainResponseSchema = InboundDomainSchema

export type InboundAddDomainResponse = Schema.Schema.Type<typeof InboundAddDomainResponseSchema>

export const InboundAddRouteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'An existing inbound domain',
        jsonSchemaExamples: ['inbound.example.com'],
      }),
      pattern: Schema.String.annotate({
        description: 'The search pattern that the mailbox name should match',
        jsonSchemaExamples: ['mailbox-*'],
      }),
      url: Schema.String.annotate({
        description: 'The webhook URL where the inbound messages will be published',
        jsonSchemaExamples: ['https://example.com/webhook-url'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['domain', 'pattern', 'url'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding a new mailbox route to an inbound domain',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        domain: 'inbound.example.com',
        pattern: 'mailbox-*',
        url: 'https://example.com/webhook-url',
      },
    ],
  })
  .annotate({ identifier: 'InboundAddRouteRequest' })

export type InboundAddRouteRequest = Schema.Schema.Type<typeof InboundAddRouteRequestSchema>

export const InboundRouteSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier of the route',
      jsonSchemaExamples: ['88.214614'],
    }),
    pattern: Schema.String.annotate({
      description: 'The search pattern that the mailbox name should match',
      jsonSchemaExamples: ['mailbox-*'],
    }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The webhook URL where inbound messages will be published',
      jsonSchemaExamples: ['https://example.com/webhook-url'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'pattern', 'url'].includes(key)),
    ),
  )
  .annotate({
    description: 'Mailbox routing rule for inbound emails',
    jsonSchemaExamples: [
      { id: '88.214614', pattern: 'mailbox-*', url: 'https://example.com/webhook-url' },
    ],
  })
  .annotate({ identifier: 'InboundRoute' })

export type InboundRoute = Schema.Schema.Type<typeof InboundRouteSchema>

export const InboundAddRouteResponseSchema = InboundRouteSchema

export type InboundAddRouteResponse = Schema.Schema.Type<typeof InboundAddRouteResponseSchema>

export const InboundCheckDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'A domain name for inbound email delivery',
        jsonSchemaExamples: ['inbound.example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for checking an inbound domain',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })
  .annotate({ identifier: 'InboundCheckDomainRequest' })

export type InboundCheckDomainRequest = Schema.Schema.Type<typeof InboundCheckDomainRequestSchema>

export const InboundCheckDomainResponseSchema = InboundDomainSchema

export type InboundCheckDomainResponse = Schema.Schema.Type<typeof InboundCheckDomainResponseSchema>

export const InboundDeleteDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'A domain name for inbound email delivery',
        jsonSchemaExamples: ['inbound.example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting an inbound domain',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })
  .annotate({ identifier: 'InboundDeleteDomainRequest' })

export type InboundDeleteDomainRequest = Schema.Schema.Type<typeof InboundDeleteDomainRequestSchema>

export const InboundDeleteDomainResponseSchema = InboundDomainSchema

export type InboundDeleteDomainResponse = Schema.Schema.Type<
  typeof InboundDeleteDomainResponseSchema
>

export const InboundDeleteRouteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of an existing route',
        jsonSchemaExamples: ['88.214614'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting an existing inbound mailbox route',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '88.214614' }],
  })
  .annotate({ identifier: 'InboundDeleteRouteRequest' })

export type InboundDeleteRouteRequest = Schema.Schema.Type<typeof InboundDeleteRouteRequestSchema>

export const InboundDeleteRouteResponseSchema = InboundRouteSchema

export type InboundDeleteRouteResponse = Schema.Schema.Type<typeof InboundDeleteRouteResponseSchema>

export const InboundDomainsRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing inbound domains',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'InboundDomainsRequest' })

export type InboundDomainsRequest = Schema.Schema.Type<typeof InboundDomainsRequestSchema>

export const InboundDomainsResponseSchema = Schema.Array(InboundDomainSchema)
  .annotate({ description: 'List of inbound domains associated with the account' })
  .annotate({ identifier: 'InboundDomainsResponse' })

export type InboundDomainsResponse = Schema.Schema.Type<typeof InboundDomainsResponseSchema>

export const InboundRoutesRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'The domain to check',
        jsonSchemaExamples: ['inbound.example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for listing mailbox routes for an inbound domain',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  })
  .annotate({ identifier: 'InboundRoutesRequest' })

export type InboundRoutesRequest = Schema.Schema.Type<typeof InboundRoutesRequestSchema>

export const InboundRoutesResponseSchema = Schema.Array(InboundRouteSchema)
  .annotate({ description: 'List of mailbox routes for an inbound domain' })
  .annotate({ identifier: 'InboundRoutesResponse' })

export type InboundRoutesResponse = Schema.Schema.Type<typeof InboundRoutesResponseSchema>

export const InboundSendRawRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      raw_message: Schema.String.annotate({
        description: 'The full MIME document of an email message',
        jsonSchemaExamples: [
          'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
        ],
      }),
      to: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
        ).annotate({
          description:
            "Optionally define the recipients to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
          jsonSchemaExamples: [['mailbox-123@inbound.example.com']],
        }),
      ),
      mail_from: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ).annotate({
          description: 'The address specified in the MAIL FROM stage of the SMTP conversation',
          jsonSchemaExamples: ['sender@example.com'],
        }),
      ),
      helo: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The hostname provided during HELO',
          jsonSchemaExamples: ['sender.example.com'],
        }),
      ),
      client_address: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The remote host's IP address",
          jsonSchemaExamples: ['192.168.1.100'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['raw_message', 'to', 'mail_from', 'helo', 'client_address'].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for sending a raw MIME document to the inbound hook',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        raw_message:
          'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
        to: ['mailbox-123@inbound.example.com'],
        mail_from: 'sender@example.com',
      },
    ],
  })
  .annotate({ identifier: 'InboundSendRawRequest' })

export type InboundSendRawRequest = Schema.Schema.Type<typeof InboundSendRawRequestSchema>

export const InboundSendRawResponseSchema = Schema.Union([
  Schema.Array(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The email address that was processed',
        jsonSchemaExamples: ['mailbox-123@inbound.example.com'],
      }),
      pattern: Schema.String.annotate({
        description: 'The route pattern that matched this email',
        jsonSchemaExamples: ['mailbox-*'],
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The webhook URL where this message was sent',
        jsonSchemaExamples: ['https://example.com/webhook-url'],
      }),
    }),
  ).annotate({
    description: 'Array of processing results showing matched routes',
    jsonSchemaExamples: [
      [
        {
          email: 'mailbox-123@inbound.example.com',
          pattern: 'mailbox-*',
          url: 'https://example.com/webhook-url',
        },
      ],
    ],
  }),
  Schema.Unknown.annotate({
    description: 'Null when no recipients are processed or message is invalid',
  }),
])
  .annotate({ description: 'Response from processing raw MIME message' })
  .annotate({ identifier: 'InboundSendRawResponse' })

export type InboundSendRawResponse = Schema.Schema.Type<typeof InboundSendRawResponseSchema>

export const InboundUpdateRouteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of an existing mailbox route',
        jsonSchemaExamples: ['88.2144614'],
      }),
      pattern: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The search pattern that the mailbox name should match (null to leave unchanged)',
          jsonSchemaExamples: ['*.*'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({
          description:
            'The webhook URL where the inbound messages will be published (null to leave unchanged)',
          jsonSchemaExamples: ['https://example.com/webhook-url'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'pattern', 'url'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for updating an existing inbound mailbox route',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: '88.2144614',
        pattern: '*.*',
        url: 'https://example.com/webhook-url',
      },
    ],
  })
  .annotate({ identifier: 'InboundUpdateRouteRequest' })

export type InboundUpdateRouteRequest = Schema.Schema.Type<typeof InboundUpdateRouteRequestSchema>

export const InboundUpdateRouteResponseSchema = InboundRouteSchema

export type InboundUpdateRouteResponse = Schema.Schema.Type<typeof InboundUpdateRouteResponseSchema>

export const MctemplatesInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      mc_template_id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Mailchimp template ID',
        jsonSchemaExamples: [12345],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['mc_template_id'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for getting Mailchimp Transactional template information',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }],
  })
  .annotate({ identifier: 'MctemplatesInfoRequest' })

export type MctemplatesInfoRequest = Schema.Schema.Type<typeof MctemplatesInfoRequestSchema>

export const MctemplatesMcTemplateSchema = Schema.Struct({
  mc_template_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Mailchimp template ID',
    jsonSchemaExamples: [12345],
  }),
  mc_template_name: Schema.String.annotate({
    description: 'Template name',
    jsonSchemaExamples: ['Welcome Email'],
  }),
  labels: Schema.Array(Schema.String).annotate({
    description: 'Array of labels (always empty for transactional templates)',
    jsonSchemaExamples: [[]],
  }),
  code: Schema.String.annotate({
    description: 'Template HTML (draft version)',
    jsonSchemaExamples: ['<div>Welcome!</div>'],
  }),
  subject: Schema.String.annotate({
    description: 'Default subject line',
    jsonSchemaExamples: ['Welcome to our service'],
  }),
  from_email: Schema.String.annotate({
    description: 'Default sending address',
    jsonSchemaExamples: ['support@example.com'],
  }),
  from_name: Schema.String.annotate({
    description: 'Default from name',
    jsonSchemaExamples: ['Support Team'],
  }),
  text: Schema.String.annotate({
    description: 'Template text (draft version)',
    jsonSchemaExamples: ['Welcome to our service!'],
  }),
  publish_code: Schema.String.annotate({
    description: 'Template HTML (published version)',
    jsonSchemaExamples: ['<div>Welcome!</div>'],
  }),
  publish_text: Schema.String.annotate({
    description: 'Template text (published version)',
    jsonSchemaExamples: ['Welcome to our service!'],
  }),
  published_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date and time when template was published in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40.26276'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40.26277'],
  }),
  draft_updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40'],
  }),
  is_broken_template: Schema.Boolean.annotate({
    description: 'Whether template has rendering errors',
    jsonSchemaExamples: [false],
  }),
})
  .annotate({
    description:
      'Mailchimp Transactional template information including content, metadata, and settings',
  })
  .annotate({ identifier: 'MctemplatesMcTemplate' })

export type MctemplatesMcTemplate = Schema.Schema.Type<typeof MctemplatesMcTemplateSchema>

export const MctemplatesInfoResponseSchema = MctemplatesMcTemplateSchema.annotate({
  description: 'Mailchimp Transactional template information',
}).annotate({ identifier: 'MctemplatesInfoResponse' })

export type MctemplatesInfoResponse = Schema.Schema.Type<typeof MctemplatesInfoResponseSchema>

export const MctemplatesListRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      search_query: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional search query to filter templates',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['search_query'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for listing Mailchimp Transactional templates',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', search_query: 'welcome' }],
  })
  .annotate({ identifier: 'MctemplatesListRequest' })

export type MctemplatesListRequest = Schema.Schema.Type<typeof MctemplatesListRequestSchema>

export const MctemplatesListResponseSchema = Schema.Array(MctemplatesMcTemplateSchema)
  .annotate({ description: 'Array of Mailchimp Transactional templates' })
  .annotate({ identifier: 'MctemplatesListResponse' })

export type MctemplatesListResponse = Schema.Schema.Type<typeof MctemplatesListResponseSchema>

export const MctemplatesRenderRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      mc_template_id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Mailchimp template ID',
        jsonSchemaExamples: [12345],
      }),
      mc_template_version: Schema.Literals(['published', 'draft'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('published')))
        .annotate({
          description: 'The template version to render - "published" or "draft"',
          jsonSchemaExamples: ['published'],
        }),
      merge_vars: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Variable name',
                  jsonSchemaExamples: ['FIRSTNAME'],
                }),
              ),
              content: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Variable value',
                  jsonSchemaExamples: ['John'],
                }),
              ),
            }),
          ),
        ).annotate({ description: 'Optional merge variables to inject into the template' }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['mc_template_id', 'mc_template_version', 'merge_vars'].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for rendering a Mailchimp Transactional template',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        mc_template_id: 12345,
        mc_template_version: 'published',
        merge_vars: [{ name: 'FIRSTNAME', content: 'John' }],
      },
    ],
  })
  .annotate({ identifier: 'MctemplatesRenderRequest' })

export type MctemplatesRenderRequest = Schema.Schema.Type<typeof MctemplatesRenderRequestSchema>

export const MctemplatesRenderResponseSchema = Schema.Struct({
  html: Schema.String.annotate({
    description: 'Rendered HTML with merge variables applied',
    jsonSchemaExamples: ['<div>Welcome, John!</div>'],
  }),
})
  .annotate({
    description: 'Rendered Mailchimp Transactional template with merge variables applied',
  })
  .annotate({ identifier: 'MctemplatesRenderResponse' })

export type MctemplatesRenderResponse = Schema.Schema.Type<typeof MctemplatesRenderResponseSchema>

export const MctemplatesTimeSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    sent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails sent during the hour',
    }),
    hard_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails that hard bounced during the hour',
    }),
    soft_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails that soft bounced during the hour',
    }),
    rejects: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails rejected during the hour',
    }),
    complaints: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of spam complaints received during the hour',
    }),
    unsubs: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unsubscribe requests received during the hour',
    }),
    opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails opened during the hour',
    }),
    unique_opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique opens generated by messages sent during the hour',
    }),
    clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of tracked URLs clicked during the hour',
    }),
    unique_clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique clicks generated by messages sent during the hour',
    }),
    time: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)).annotate({
      description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
      jsonSchemaExamples: ['2025-08-29 15:00:00'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'sent',
          'hard_bounces',
          'soft_bounces',
          'rejects',
          'complaints',
          'unsubs',
          'opens',
          'unique_opens',
          'clicks',
          'unique_clicks',
          'time',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Hourly statistics for a Mailchimp Transactional template in a specific time period',
  })
  .annotate({ identifier: 'MctemplatesTimeSeries' })

export type MctemplatesTimeSeries = Schema.Schema.Type<typeof MctemplatesTimeSeriesSchema>

export const MctemplatesTimeSeriesRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      mc_template_id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Mailchimp template ID',
        jsonSchemaExamples: [12345],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['mc_template_id'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for getting Mailchimp Transactional template time series data',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }],
  })
  .annotate({ identifier: 'MctemplatesTimeSeriesRequest' })

export type MctemplatesTimeSeriesRequest = Schema.Schema.Type<
  typeof MctemplatesTimeSeriesRequestSchema
>

export const MctemplatesTimeSeriesResponseSchema = Schema.Array(MctemplatesTimeSeriesSchema)
  .annotate({
    description:
      'Array of hourly stats for the last 30 days for a Mailchimp Transactional template',
  })
  .annotate({ identifier: 'MctemplatesTimeSeriesResponse' })

export type MctemplatesTimeSeriesResponse = Schema.Schema.Type<
  typeof MctemplatesTimeSeriesResponseSchema
>

export const MessagesCancelScheduledRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({
      description:
        'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
      jsonSchemaExamples: ['I_dtFt2ZNPW5QD9-FaDU1A'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/cancel-scheduled' })
  .annotate({ identifier: 'MessagesCancelScheduledRequest' })

export type MessagesCancelScheduledRequest = Schema.Schema.Type<
  typeof MessagesCancelScheduledRequestSchema
>

export const MessagesScheduledSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'The message unique identifier' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
  ).annotate({
    description: 'When the message was created',
    jsonSchemaExamples: ['2025-08-29 18:47:42'],
  }),
  send_at: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)).annotate({
    description: 'When the message is scheduled to be sent',
    jsonSchemaExamples: ['2025-09-05 18:47:41'],
  }),
  from_email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The sender email address' }),
  to: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The recipient email address' }),
  subject: Schema.String.annotate({ description: 'The message subject' }),
})
  .annotate({ description: 'Information about a scheduled message' })
  .annotate({ identifier: 'MessagesScheduled' })

export type MessagesScheduled = Schema.Schema.Type<typeof MessagesScheduledSchema>

export const MessagesCancelScheduledResponseSchema = MessagesScheduledSchema

export type MessagesCancelScheduledResponse = Schema.Schema.Type<
  typeof MessagesCancelScheduledResponseSchema
>

export const MessagesClickDetailSchema = Schema.Struct({
  ts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix timestamp when the click occurred',
  }),
  url: Schema.String.annotate({ description: 'The URL that was clicked' }),
  ip: Schema.String.annotate({ description: 'IP address of the clicker' }),
  location: Schema.String.annotate({ description: 'Geographic location of the clicker' }),
  ua: Schema.String.annotate({ description: 'User agent of the clicker' }),
})
  .annotate({ description: 'Details about a message click event' })
  .annotate({ identifier: 'MessagesClickDetail' })

export type MessagesClickDetail = Schema.Schema.Type<typeof MessagesClickDetailSchema>

export const MessagesContentRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({
      description:
        'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
      jsonSchemaExamples: ['abc123abc123abc123abc123abc123'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/content' })
  .annotate({ identifier: 'MessagesContentRequest' })

export type MessagesContentRequest = Schema.Schema.Type<typeof MessagesContentRequestSchema>

export const MessagesMessageBaseSchema = Schema.Struct({
  ts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix timestamp when the message was sent',
  }),
  _id: Schema.String.annotate({ description: "The message's unique id" }),
  tags: Schema.Array(Schema.String).annotate({
    description: 'List of tags associated with the message',
  }),
})
  .annotate({ description: 'Core message information returned by Mandrill API' })
  .annotate({ identifier: 'MessagesMessageBase' })

export type MessagesMessageBase = Schema.Schema.Type<typeof MessagesMessageBaseSchema>

export const MessagesEmailContentSchema = (() => {
  const M0 = MessagesMessageBaseSchema
  const M1 = Schema.Struct({
    from_email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The sender email address' }),
    from_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The sender name' }),
    ),
    subject: Schema.String.annotate({ description: 'The message subject' }),
    to: Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ description: 'The recipient email address' }),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The recipient name' })),
    }).annotate({ description: 'The recipient information' }),
    headers: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The message headers',
    }),
    text: Schema.String.annotate({ description: 'The text content of the message' }),
    html: Schema.String.annotate({ description: 'The full HTML content of the message' }),
    attachments: Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The attachment filename' }),
        type: Schema.String.annotate({ description: 'The MIME type of the attachment' }),
        content: Schema.String.annotate({ description: 'The attachment content' }),
      }),
    ).annotate({ description: 'List of attachments' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'The parsed content of a message' })
  .annotate({ identifier: 'MessagesEmailContent' })

export type MessagesEmailContent = Schema.Schema.Type<typeof MessagesEmailContentSchema>

export const MessagesSmsContentSchema = (() => {
  const M0 = MessagesMessageBaseSchema
  const M1 = Schema.Struct({
    channel: Schema.Literal('sms').annotate({
      description: 'The channel type for this message',
      jsonSchemaExamples: ['sms'],
    }),
    to: Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
      description: 'The recipient phone number',
      jsonSchemaExamples: ['+10000000000'],
    }),
    from: Schema.String.annotate({
      description: 'The SMS sender identifier',
      jsonSchemaExamples: [''],
    }),
    text: Schema.String.annotate({ description: 'The SMS message text content' }),
    state: Schema.Literals([
      'sent',
      'bounced',
      'rejected',
      'queued',
      'scheduled',
      'canceled',
    ]).annotate({
      description: 'Sending status of this message',
      jsonSchemaExamples: ['canceled'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'The content of an SMS message' })
  .annotate({ identifier: 'MessagesSmsContent' })

export type MessagesSmsContent = Schema.Schema.Type<typeof MessagesSmsContentSchema>

export const MessagesContentResponseSchema = Schema.Union([
  MessagesEmailContentSchema.annotate({ description: 'Email message content' }),
  MessagesSmsContentSchema.annotate({ description: 'SMS message content' }),
])
  .annotate({ description: 'The content of the message (email or SMS)' })
  .annotate({ identifier: 'MessagesContentResponse' })

export type MessagesContentResponse = Schema.Schema.Type<typeof MessagesContentResponseSchema>

export const MessagesEmailDetailsSchema = Schema.Struct({
  sender: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The sender email address', jsonSchemaExamples: ['user@example.com'] }),
  template: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Template used if applicable' }),
  ),
  mc_template: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Mailchimp template used if applicable' }),
  ),
  subject: Schema.String.annotate({ description: 'The message subject' }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'The recipient email address',
    jsonSchemaExamples: ['user@example.com'],
  }),
})
  .annotate({ description: 'Details for an email' })
  .annotate({ identifier: 'MessagesEmailDetails' })

export type MessagesEmailDetails = Schema.Schema.Type<typeof MessagesEmailDetailsSchema>

export const MessagesOpenDetailSchema = Schema.Struct({
  ts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix timestamp when the open occurred',
  }),
  ip: Schema.String.annotate({ description: 'IP address of the opener' }),
  location: Schema.String.annotate({ description: 'Geographic location of the opener' }),
  ua: Schema.String.annotate({ description: 'User agent of the opener' }),
})
  .annotate({ description: 'Details about a message open event' })
  .annotate({ identifier: 'MessagesOpenDetail' })

export type MessagesOpenDetail = Schema.Schema.Type<typeof MessagesOpenDetailSchema>

export const MessagesTrackingFieldsSchema = Schema.Struct({
  opens: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of times the message has been opened',
  }),
  clicks: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of times links in the message have been clicked',
  }),
  opens_detail: Schema.Array(MessagesOpenDetailSchema).annotate({
    description: 'Details about opens, if captured',
  }),
  clicks_detail: Schema.Array(MessagesClickDetailSchema).annotate({
    description: 'Details about clicks, if captured',
  }),
  state: Schema.Literals([
    'sent',
    'bounced',
    'rejected',
    'queued',
    'scheduled',
    'canceled',
  ]).annotate({ description: 'Sending status of this message' }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Any custom metadata provided when the message was sent',
    }),
  ),
})
  .annotate({ description: 'Fields for tracking activity of a message' })
  .annotate({ identifier: 'MessagesTrackingFields' })

export type MessagesTrackingFields = Schema.Schema.Type<typeof MessagesTrackingFieldsSchema>

export const MessagesSmtpEventSchema = Schema.Struct({
  ts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix timestamp when the event occurred',
  }),
  type: Schema.Literals(['sent', 'bounced', 'rejected', 'delivered']).annotate({
    description: 'The type of SMTP event',
  }),
  diag: Schema.String.annotate({
    description: "The SMTP response from the recipient's server or internal diagnostic",
  }),
  source_ip: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ).annotate({ description: 'The IP address that sent the message' }),
  destination_ip: Schema.String.annotate({
    description: "The IP address of the recipient's server (empty string for internal processing)",
    jsonSchemaExamples: ['198.2.132.48'],
  }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The size of the message in bytes',
  }),
})
  .annotate({ description: 'Details about an SMTP event' })
  .annotate({ identifier: 'MessagesSmtpEvent' })

export type MessagesSmtpEvent = Schema.Schema.Type<typeof MessagesSmtpEventSchema>

export const MessagesEmailInfoSchema = (() => {
  const M0 = MessagesMessageBaseSchema
  const M1 = MessagesEmailDetailsSchema
  const M2 = MessagesTrackingFieldsSchema
  const M3 = Schema.Struct({
    smtp_events: Schema.Array(MessagesSmtpEventSchema).annotate({
      description: 'SMTP events related to the message',
    }),
    diag: Schema.NullOr(Schema.String).annotate({
      description: 'Diagnostic information about why the message was rejected',
    }),
    subaccount: Schema.NullOr(Schema.String).annotate({
      description: 'The subaccount used to send the message',
    }),
    resends: Schema.Array(Schema.Struct({})).annotate({ description: 'Array of resend attempts' }),
    reject: Schema.NullOr(
      Schema.Struct({
        reason: Schema.optionalKey(
          Schema.String.annotate({ description: 'The reason for rejection' }),
        ),
        last_event_at: Schema.optionalKey(
          Schema.String.annotate({ description: 'When the rejection occurred' }),
        ),
      }),
    ).annotate({ description: 'Rejection details if message was rejected' }),
    bounce_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Description of bounce/rejection reason (only present for rejected messages)',
      }),
    ),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Detailed information about a sent email message' })
  .annotate({ identifier: 'MessagesEmailInfo' })

export type MessagesEmailInfo = Schema.Schema.Type<typeof MessagesEmailInfoSchema>

export const MessagesInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({
      description:
        'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
      jsonSchemaExamples: ['abc123abc123abc123abc123abc123'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/info' })
  .annotate({ identifier: 'MessagesInfoRequest' })

export type MessagesInfoRequest = Schema.Schema.Type<typeof MessagesInfoRequestSchema>

export const MessagesSmsEventSchema = Schema.Struct({
  ts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix timestamp when the event occurred',
    jsonSchemaExamples: [1757080445],
  }),
  state: Schema.Literals(['sent', 'delivered', 'failed', 'canceled']).annotate({
    description: 'The state of the SMS event',
    jsonSchemaExamples: ['canceled'],
  }),
  sub_state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional state details',
      jsonSchemaExamples: ['NOT_SUBSCRIBED'],
    }),
  ),
})
  .annotate({ description: 'Details about an SMS event' })
  .annotate({ identifier: 'MessagesSmsEvent' })

export type MessagesSmsEvent = Schema.Schema.Type<typeof MessagesSmsEventSchema>

export const MessagesSmsInfoSchema = (() => {
  const M0 = MessagesMessageBaseSchema
  const M1 = MessagesTrackingFieldsSchema
  const M2 = Schema.Struct({
    channel: Schema.Literal('sms').annotate({
      description: 'The channel type for this message',
      jsonSchemaExamples: ['sms'],
    }),
    to: Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
      description: 'The recipient phone number',
      jsonSchemaExamples: ['+10000000000'],
    }),
    from: Schema.String.annotate({
      description: 'The SMS sender identifier',
      jsonSchemaExamples: [''],
    }),
    text: Schema.String.annotate({ description: 'The SMS message text content' }),
    consent: Schema.Literals(['onetime', 'recurring', 'recurring-no-confirm']).annotate({
      description: 'The consent type for this SMS',
      jsonSchemaExamples: ['onetime'],
    }),
    sms_events: Schema.Array(MessagesSmsEventSchema).annotate({
      description: 'SMS events related to the message',
    }),
    subaccount: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The subaccount used to send the message',
      }),
    ),
    reject: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'The reason for rejection' }),
          ),
          last_event_at: Schema.optionalKey(
            Schema.String.annotate({ description: 'When the rejection occurred' }),
          ),
        }),
      ).annotate({ description: 'Rejection details if message was rejected' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Detailed information about a sent SMS message' })
  .annotate({ identifier: 'MessagesSmsInfo' })

export type MessagesSmsInfo = Schema.Schema.Type<typeof MessagesSmsInfoSchema>

export const MessagesInfoResponseSchema = Schema.Union([
  MessagesEmailInfoSchema.annotate({ description: 'Email message information' }),
  MessagesSmsInfoSchema.annotate({ description: 'SMS message information' }),
])
  .annotate({ description: 'Information about the message (email or SMS)' })
  .annotate({ identifier: 'MessagesInfoResponse' })

export type MessagesInfoResponse = Schema.Schema.Type<typeof MessagesInfoResponseSchema>

export const MessagesListScheduledRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    to: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({
        description: 'an optional recipient address to restrict results to',
        jsonSchemaExamples: ['test.recipient@example.com'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/list-scheduled' })
  .annotate({ identifier: 'MessagesListScheduledRequest' })

export type MessagesListScheduledRequest = Schema.Schema.Type<
  typeof MessagesListScheduledRequestSchema
>

export const MessagesListScheduledResponseSchema = Schema.Array(MessagesScheduledSchema)
  .annotate({ description: 'Array of scheduled messages' })
  .annotate({ identifier: 'MessagesListScheduledResponse' })

export type MessagesListScheduledResponse = Schema.Schema.Type<
  typeof MessagesListScheduledResponseSchema
>

export const MessagesParseRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    raw_message: Schema.String.annotate({
      description: 'the full MIME document of an email message',
      jsonSchemaExamples: [
        'From: sender@example.com\\nTo: recipient.email@example.com\\nSubject: Some Subject\\n\\nSome content.',
      ],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/parse' })
  .annotate({ identifier: 'MessagesParseRequest' })

export type MessagesParseRequest = Schema.Schema.Type<typeof MessagesParseRequestSchema>

export const MessagesParseResponseSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The parsed message headers',
  }),
  text: Schema.String.annotate({ description: 'The text content of the message' }),
  text_flowed: Schema.Boolean.annotate({
    description: 'Whether the text content uses format=flowed',
  }),
  attachments: Schema.Array(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The attachment filename' })),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'The MIME type of the attachment' }),
      ),
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'The attachment content' }),
      ),
      binary: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the attachment is binary' }),
      ),
    }),
  ).annotate({ description: 'List of parsed attachments' }),
  from_email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The sender email address' }),
  from_name: Schema.String.annotate({ description: 'The sender name' }),
  html: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The HTML content if present' }),
  ),
  to: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The recipient email address' }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The recipient name' }),
        ),
      }),
    ).annotate({ description: 'List of recipients' }),
  ),
  subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The message subject' }),
  ),
})
  .annotate({ description: 'The parsed components of a raw MIME message' })
  .annotate({ identifier: 'MessagesParseResponse' })

export type MessagesParseResponse = Schema.Schema.Type<typeof MessagesParseResponseSchema>

export const MessagesRequestComponentSchema = Schema.Struct({
  html: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'the full HTML content to be sent' }),
  ),
  text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'optional full text content to be sent' }),
  ),
  subject: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 998, {
          expected: 'a string of at most 998 characters',
        }),
      ),
    ).annotate({ description: 'the message subject' }),
  ),
  from_email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description: 'the sender email address',
      jsonSchemaExamples: ['message.from@example.com'],
    }),
  ),
  from_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'optional from name to be used',
      jsonSchemaExamples: ['Example Name'],
    }),
  ),
  to: Schema.Array(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'The email address of the recipient',
          jsonSchemaExamples: ['to.email@example.com'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The optional display name to use for the recipient',
          jsonSchemaExamples: ['Recipient Name'],
        }),
      ),
      type: Schema.NullOr(Schema.Literals(['to', 'cc', 'bcc']))
        .pipe(Schema.withDecodingDefault(Effect.succeed('to')))
        .annotate({
          description:
            'the header type to use for the recipient, defaults to "to" if not provided Possible values: "to", "cc", or "bcc".',
        }),
    }),
  ).annotate({ description: 'an array of recipient information.' }),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'optional extra headers to add to the message (most headers are allowed)',
    }),
  ),
  important: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'whether or not this message is important, and should be delivered ahead of non-important messages',
    }),
  ),
  track_opens: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'whether or not to turn on open tracking for the message',
    }),
  ),
  track_clicks: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'whether or not to turn on click tracking for the message',
    }),
  ),
  auto_text: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'whether or not to automatically generate a text part for messages that are not given text',
    }),
  ),
  auto_html: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'whether or not to automatically generate an HTML part for messages that are not given HTML',
    }),
  ),
  inline_css: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'whether or not to automatically inline all CSS styles provided in the message HTML - only for HTML documents less than 256KB in size',
    }),
  ),
  url_strip_qs: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'whether or not to strip the query string from URLs when aggregating tracked URL data',
    }),
  ),
  preserve_recipients: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'whether or not to expose all recipients in to "To" header for each email',
    }),
  ),
  view_content_link: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'set to false to remove content logging for sensitive emails',
    }),
  ),
  bcc_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description: "an optional address to receive an exact copy of each recipient's email",
    }),
  ),
  tracking_domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'a custom domain to use for tracking opens and clicks instead of mandrillapp.com',
    }),
  ),
  signing_domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'a custom domain to use for SPF/DKIM signing instead of mandrill (for "via" or "on behalf of" in email clients)',
    }),
  ),
  return_path_domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "a custom domain to use for the messages's return-path",
    }),
  ),
  merge: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
    }),
  ),
  merge_language: Schema.NullOr(Schema.Literals(['mailchimp', 'handlebars']))
    .pipe(Schema.withDecodingDefault(Effect.succeed('mailchimp')))
    .annotate({
      description:
        'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
    }),
  global_merge_vars: Schema.optionalKey(
    Schema.Array(MergeVarSchema).annotate({
      description:
        'global merge variables to use for all recipients. You can override these per recipient.',
    }),
  ),
  merge_vars: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        rcpt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Email address of the recipient',
            jsonSchemaExamples: ['recipient.email@example.com'],
          }),
        ),
        vars: Schema.optionalKey(
          Schema.Array(MergeVarSchema).annotate({
            description: 'Recipient-specific merge variables',
          }),
        ),
      }),
    ).annotate({
      description:
        'per-recipient merge variables, which override global merge variables with the same name.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'an array of string to tag the message with. Stats are accumulated using tags, though we only store the first 100 we see, so this should not be unique or change frequently. Tags should be 50 characters or less. Any tags starting with an underscore are reserved for internal use and will cause errors.',
    }),
  ),
  subaccount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'the unique id of a subaccount for this message - must already exist or will fail with an error',
    }),
  ),
  google_analytics_domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'an array of strings indicating for which any matching URLs will automatically have Google Analytics parameters appended to their query string automatically.',
    }),
  ),
  google_analytics_campaign: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
      description:
        "optional string indicating the value to set for the utm_campaign tracking parameter. If this isn't provided the email's from address will be used instead.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'metadata an associative array of user metadata. Mandrill will store this metadata and make it available for retrieval. In addition, you can select up to 10 metadata fields to index and make searchable using the Mandrill search api.',
      jsonSchemaExamples: [{ website: 'www.example.com' }],
    }),
  ),
  recipient_metadata: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        rcpt: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['recipient.email@example.com'] }),
        ),
        values: Schema.optionalKey(
          Schema.Struct({}).annotate({ jsonSchemaExamples: [{ user_id: 123456 }] }),
        ),
      }),
    ).annotate({
      description:
        'Per-recipient metadata that will override the global values specified in the metadata parameter.',
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'the MIME type of the attachment',
            jsonSchemaExamples: ['text/plain'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'the file name of the attachment',
            jsonSchemaExamples: ['myfile.txt'],
          }),
        ),
        content: Schema.optionalKey(
          Schema.String.annotate({
            description: 'the content of the attachment as a base64-encoded string',
          }),
        ),
      }),
    ).annotate({ description: 'an array of supported attachments to add to the message' }),
  ),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'the MIME type of the image - must start with "image/"',
            jsonSchemaExamples: ['image/png'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'the content ID of the image - used <img src="cid:THIS_VALUE"> to reference the image in your HTML content',
          }),
        ),
        content: Schema.optionalKey(
          Schema.String.annotate({
            description: 'the content of the image as a base64-encoded string',
          }),
        ),
      }),
    ).annotate({ description: 'an array of embedded images to add to the message' }),
  ),
})
  .annotate({ description: 'Mandrill message payload for transactional email' })
  .annotate({ identifier: 'MessagesRequestComponent' })

export type MessagesRequestComponent = Schema.Schema.Type<typeof MessagesRequestComponentSchema>

export const MessagesRescheduleRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({
      description:
        'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
      jsonSchemaExamples: ['I_dtFt2ZNPW5QD9-FaDU1A'],
    }),
    send_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "the new UTC timestamp when the message should sent. Mandrill can't time travel, so if you specify a time in past the message will be sent immediately",
      jsonSchemaExamples: ['2020-06-01 08:15:01'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/reschedule' })
  .annotate({ identifier: 'MessagesRescheduleRequest' })

export type MessagesRescheduleRequest = Schema.Schema.Type<typeof MessagesRescheduleRequestSchema>

export const MessagesRescheduleResponseSchema = MessagesScheduledSchema

export type MessagesRescheduleResponse = Schema.Schema.Type<typeof MessagesRescheduleResponseSchema>

export const MessagesSearchRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    query: Schema.optionalKey(
      Schema.String.annotate({
        description: 'search terms to find matching messages',
        jsonSchemaExamples: ['*'],
      }),
    ),
    date_from: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: 'start date' }),
    ),
    date_to: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: 'end date' }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'an array of tag names to narrow the search to',
      }),
    ),
    senders: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
      ).annotate({ description: 'an array of sender addresses to narrow the search to' }),
    ),
    api_keys: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'an array of API keys to narrow the search to',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1000),
      ).annotate({
        description:
          'the maximum number of results to return, defaults to 100, upper limit of 1000',
        jsonSchemaExamples: [100],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/search' })
  .annotate({ identifier: 'MessagesSearchRequest' })

export type MessagesSearchRequest = Schema.Schema.Type<typeof MessagesSearchRequestSchema>

export const MessagesSearchResponseSchema = Schema.Array(
  Schema.Union([
    MessagesEmailInfoSchema.annotate({ description: 'Email message search result' }),
    MessagesSmsInfoSchema.annotate({ description: 'SMS message search result' }),
  ]),
)
  .annotate({
    description:
      'Array of messages matching the search query (can include both email and SMS messages)',
  })
  .annotate({ identifier: 'MessagesSearchResponse' })

export type MessagesSearchResponse = Schema.Schema.Type<typeof MessagesSearchResponseSchema>

export const MessagesSearchTimeSeriesSchema = Schema.Struct({
  time: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)).annotate({
    description: 'The hour that the statistic occurred',
    jsonSchemaExamples: ['2025-08-29 18:00:00'],
  }),
  sent: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of emails sent during the time period',
  }),
  opens: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of emails opened during the time period',
  }),
  clicks: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of clicks during the time period',
  }),
  hard_bounces: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of hard bounces during the time period',
  }),
  soft_bounces: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of soft bounces during the time period',
  }),
  rejects: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of emails rejected during the time period',
  }),
  complaints: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of spam complaints during the time period',
  }),
  unsubs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of unsubscribes during the time period',
  }),
  unique_opens: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of unique opens during the time period',
  }),
  unique_clicks: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of unique clicks during the time period',
  }),
})
  .annotate({ description: 'Time series data point for message search results' })
  .annotate({ identifier: 'MessagesSearchTimeSeries' })

export type MessagesSearchTimeSeries = Schema.Schema.Type<typeof MessagesSearchTimeSeriesSchema>

export const MessagesSearchTimeSeriesRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    query: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the search terms to find matching messages for',
        jsonSchemaExamples: ['email:gmail.com'],
      }),
    ),
    date_from: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: 'start date', jsonSchemaExamples: ['2013-01-01'] }),
    ),
    date_to: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: 'end date', jsonSchemaExamples: ['2013-01-02'] }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'an array of tag names to narrow the search to, will return messages that contain ANY of the tags',
        jsonSchemaExamples: [['password-reset', 'welcome']],
      }),
    ),
    senders: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
      ).annotate({
        description:
          'an array of sender addresses to narrow the search to, will return messages sent by ANY of the senders',
        jsonSchemaExamples: [['sender@example.com']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/search-time-series' })
  .annotate({ identifier: 'MessagesSearchTimeSeriesRequest' })

export type MessagesSearchTimeSeriesRequest = Schema.Schema.Type<
  typeof MessagesSearchTimeSeriesRequestSchema
>

export const MessagesSearchTimeSeriesResponseSchema = Schema.Array(MessagesSearchTimeSeriesSchema)
  .annotate({ description: 'Array of hourly message stats matching the search query' })
  .annotate({ identifier: 'MessagesSearchTimeSeriesResponse' })

export type MessagesSearchTimeSeriesResponse = Schema.Schema.Type<
  typeof MessagesSearchTimeSeriesResponseSchema
>

export const MessagesSendMcTemplateRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    mc_template_id: Schema.Number.check(Schema.isInt()).annotate({
      description: "the Mailchimp Transactional template ID from the user's account",
      jsonSchemaExamples: [12345],
    }),
    mc_template_version: Schema.optionalKey(
      Schema.Literals(['draft', 'published']).annotate({
        description:
          'which version of the template to use - "draft" for draft content or "published" for published content. Defaults to "published". Note: requesting "published" when the template has not been published will return a 404 error.',
        jsonSchemaExamples: ['published'],
      }),
    ),
    message: MessagesRequestComponentSchema.annotate({
      description: 'the other information on the message to send - same as /messages/send',
    }),
    async: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      }),
    ),
    ip_pool: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      }),
    ),
    send_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/send-mc-template' })
  .annotate({ identifier: 'MessagesSendMcTemplateRequest' })

export type MessagesSendMcTemplateRequest = Schema.Schema.Type<
  typeof MessagesSendMcTemplateRequestSchema
>

export const MessagesSendResultSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'The email address of the recipient',
    jsonSchemaExamples: ['recipient.email@example.com'],
  }),
  status: Schema.Literals(['sent', 'queued', 'scheduled', 'rejected', 'invalid']).annotate({
    description: 'The sending status of the recipient',
  }),
  reject_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description: 'The reason for the rejection if the recipient status is rejected',
      jsonSchemaExamples: [null],
    }),
  ),
  queued_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description: 'The reason for the queuing if the recipient status is queued',
      jsonSchemaExamples: [null],
    }),
  ),
  _id: Schema.String.annotate({ description: "The message's unique id" }),
})
  .annotate({ description: 'The sending results for a single recipient' })
  .annotate({ identifier: 'MessagesSendResult' })

export type MessagesSendResult = Schema.Schema.Type<typeof MessagesSendResultSchema>

export const MessagesSendResponseSchema = Schema.Array(MessagesSendResultSchema)
  .annotate({ description: 'Array of send results, one per recipient' })
  .annotate({ identifier: 'MessagesSendResponse' })

export type MessagesSendResponse = Schema.Schema.Type<typeof MessagesSendResponseSchema>

export const MessagesSendMcTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendMcTemplateResponse = Schema.Schema.Type<
  typeof MessagesSendMcTemplateResponseSchema
>

export const MessagesSendRawRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    raw_message: Schema.String.annotate({
      description: 'the full MIME document of an email message',
    }),
    from_email: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({
        description:
          "optionally define the sender address - otherwise we'll use the address found in the provided headers",
      }),
    ),
    from_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'optionally define the sender alias' }),
    ),
    to: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({
        description:
          "optionally define the recipient to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
        jsonSchemaExamples: [['recipient.email@example.com']],
      }),
    ),
    async: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      }),
    ),
    ip_pool: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      }),
    ),
    send_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      }),
    ),
    return_path_domain: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "a custom domain to use for the messages' return-path",
        jsonSchemaExamples: [null],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/send-raw' })
  .annotate({ identifier: 'MessagesSendRawRequest' })

export type MessagesSendRawRequest = Schema.Schema.Type<typeof MessagesSendRawRequestSchema>

export const MessagesSendRawResponseSchema = MessagesSendResponseSchema

export type MessagesSendRawResponse = Schema.Schema.Type<typeof MessagesSendRawResponseSchema>

export const MessagesSendRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    message: MessagesRequestComponentSchema.annotate({
      description: 'the information on the message to send',
    }),
    async: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      }),
    ),
    ip_pool: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      }),
    ),
    send_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/send' })
  .annotate({ identifier: 'MessagesSendRequest' })

export type MessagesSendRequest = Schema.Schema.Type<typeof MessagesSendRequestSchema>

export const MessagesSendSmsRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    message: Schema.Struct({
      sms: Schema.Struct({
        text: Schema.String.annotate({
          description: 'The SMS message content to be sent.',
          jsonSchemaExamples: ['Hello from Mandrill SMS!'],
        }),
        to: Schema.Array(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
          description: 'The phone numbers to send the SMS to.',
          jsonSchemaExamples: [['+10000000000', '+10000000001']],
        }),
        from: Schema.String.annotate({
          description: 'The phone number to send the SMS from.',
          jsonSchemaExamples: ['+10000000000'],
        }),
        consent: Schema.Literals(['onetime', 'recurring', 'recurring-no-confirm']).annotate({
          description: 'The consent type for this SMS',
          jsonSchemaExamples: ['onetime'],
        }),
        track_clicks: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'whether or not to turn on click tracking for the message',
          }),
        ),
      }),
      merge: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
        }),
      ),
      merge_language: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
        }),
      ),
      global_merge_vars: Schema.optionalKey(
        Schema.Array(MergeVarSchema).annotate({
          description:
            'global merge variables to use for all recipients. You can override these per recipient.',
        }),
      ),
      merge_vars: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            rcpt: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                description: 'Phone number of the recipient',
                jsonSchemaExamples: ['+11234567890'],
              }),
            ),
            vars: Schema.optionalKey(
              Schema.Array(MergeVarSchema).annotate({
                description: 'Recipient-specific merge variables',
              }),
            ),
          }),
        ).annotate({
          description:
            'per-recipient merge variables, which override global merge variables with the same name.',
        }),
      ),
    }),
    async: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send-sms will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/send-sms' })
  .annotate({ identifier: 'MessagesSendSmsRequest' })

export type MessagesSendSmsRequest = Schema.Schema.Type<typeof MessagesSendSmsRequestSchema>

export const MessagesSmsMessageSchema = Schema.Struct({
  to: Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
    description: 'The phone number of the recipient',
    jsonSchemaExamples: ['+10000000000'],
  }),
  from: Schema.String.annotate({
    description: 'The phone number of the sender',
    jsonSchemaExamples: ['+10000000000'],
  }),
  status: Schema.Literals(['sent', 'queued', 'scheduled', 'rejected', 'invalid']).annotate({
    description: 'The sending status of the recipient',
    jsonSchemaExamples: ['sent'],
  }),
  reject_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description: 'The reason for the rejection if the recipient status is rejected',
      jsonSchemaExamples: [null],
    }),
  ),
  queue_reason: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['async requested by user', 'multiple recipients'])).annotate({
      description: 'The reason for the queuing if the recipient status is queued',
      jsonSchemaExamples: [null],
    }),
  ),
  _id: Schema.String.annotate({
    description: "The message's unique id",
    jsonSchemaExamples: ['d451905551f64e279440e833d25b7ff0'],
  }),
})
  .annotate({ description: 'The sending results for a single SMS recipient' })
  .annotate({ identifier: 'MessagesSmsMessage' })

export type MessagesSmsMessage = Schema.Schema.Type<typeof MessagesSmsMessageSchema>

export const MessagesSendSmsResponseSchema = Schema.Array(MessagesSmsMessageSchema)
  .annotate({ description: 'Array of SMS send results, one per recipient' })
  .annotate({ identifier: 'MessagesSendSmsResponse' })

export type MessagesSendSmsResponse = Schema.Schema.Type<typeof MessagesSendSmsResponseSchema>

export const MessagesSendTemplateRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    template_name: Schema.String.annotate({
      description:
        "the immutable slug of a template that exists in the user's account. Make sure you don't use the template name as this one might change.",
    }),
    template_content: Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'the name of the mc:edit editable region to inject into',
          }),
        ),
        content: Schema.optionalKey(
          Schema.String.annotate({ description: 'the content to inject' }),
        ),
      }),
    ).annotate({
      description:
        'an array of template content to send. Each item in the array should be a struct with two keys - name: the name of the content block to set the content for, and content: the actual content to put into the block',
    }),
    message: MessagesRequestComponentSchema.annotate({
      description:
        'the other information on the message to send - same as /messages/send, but without the html content',
    }),
    async: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      }),
    ),
    ip_pool: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      }),
    ),
    send_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for messages/send-template' })
  .annotate({ identifier: 'MessagesSendTemplateRequest' })

export type MessagesSendTemplateRequest = Schema.Schema.Type<
  typeof MessagesSendTemplateRequestSchema
>

export const MessagesSendTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendTemplateResponse = Schema.Schema.Type<
  typeof MessagesSendTemplateResponseSchema
>

export const MetadataAddRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'A unique identifier for the metadata field',
        jsonSchemaExamples: ['group_id'],
      }),
      view_template: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ).annotate({
          description:
            'Optional Mustache template to control how the metadata is rendered in your activity log',
          jsonSchemaExamples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'view_template'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding a custom metadata field',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'group_id',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  })
  .annotate({ identifier: 'MetadataAddRequest' })

export type MetadataAddRequest = Schema.Schema.Type<typeof MetadataAddRequestSchema>

export const MetadataResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Unique identifier for the metadata field',
      jsonSchemaExamples: ['group_id'],
    }),
    state: Schema.Literals(['active', 'delete', 'index', 'failed']).annotate({
      description: 'Current state of the metadata field',
      jsonSchemaExamples: ['active'],
    }),
    view_template: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({
        description: 'Mustache template to control how the metadata is rendered in activity logs',
        jsonSchemaExamples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'state', 'view_template'].includes(key)),
    ),
  )
  .annotate({
    description: 'Response data for metadata field operations',
    jsonSchemaExamples: [
      {
        name: 'group_id',
        state: 'active',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  })
  .annotate({ identifier: 'MetadataResponseData' })

export type MetadataResponseData = Schema.Schema.Type<typeof MetadataResponseDataSchema>

export const MetadataAddResponseSchema = MetadataResponseDataSchema

export type MetadataAddResponse = Schema.Schema.Type<typeof MetadataAddResponseSchema>

export const MetadataDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'The unique identifier of the metadata field to delete',
        jsonSchemaExamples: ['group_id'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a custom metadata field',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'group_id' }],
  })
  .annotate({ identifier: 'MetadataDeleteRequest' })

export type MetadataDeleteRequest = Schema.Schema.Type<typeof MetadataDeleteRequestSchema>

export const MetadataDeleteResponseSchema = MetadataResponseDataSchema

export type MetadataDeleteResponse = Schema.Schema.Type<typeof MetadataDeleteResponseSchema>

export const MetadataListRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing custom metadata fields',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'MetadataListRequest' })

export type MetadataListRequest = Schema.Schema.Type<typeof MetadataListRequestSchema>

export const MetadataListResponseSchema = Schema.Array(MetadataResponseDataSchema)
  .annotate({ description: 'List of custom metadata fields for the account' })
  .annotate({ identifier: 'MetadataListResponse' })

export type MetadataListResponse = Schema.Schema.Type<typeof MetadataListResponseSchema>

export const MetadataSchema = MetadataResponseDataSchema

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const MetadataUpdateRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'The unique identifier of the metadata field to update',
        jsonSchemaExamples: ['group_id'],
      }),
      view_template: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description:
          'Mustache template to control how the metadata is rendered in your activity log',
        jsonSchemaExamples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'view_template'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for updating a custom metadata field',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'group_id',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  })
  .annotate({ identifier: 'MetadataUpdateRequest' })

export type MetadataUpdateRequest = Schema.Schema.Type<typeof MetadataUpdateRequestSchema>

export const MetadataUpdateResponseSchema = MetadataResponseDataSchema

export type MetadataUpdateResponse = Schema.Schema.Type<typeof MetadataUpdateResponseSchema>

export const RejectsAddRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'An email address to block',
        jsonSchemaExamples: ['user@example.com'],
      }),
      comment: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional comment describing the rejection',
          jsonSchemaExamples: ['Manually blocked due to spam complaints'],
        }),
      ),
      subaccount: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'An optional unique identifier for the subaccount to limit the blacklist entry',
          jsonSchemaExamples: ['cust-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'comment', 'subaccount'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding an email to the rejection blacklist',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        comment: 'Manually blocked due to spam complaints',
        subaccount: 'cust-123',
      },
    ],
  })
  .annotate({ identifier: 'RejectsAddRequest' })

export type RejectsAddRequest = Schema.Schema.Type<typeof RejectsAddRequestSchema>

export const RejectsAddResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'The email address you provided',
      jsonSchemaExamples: ['user@example.com'],
    }),
    added: Schema.Boolean.annotate({
      description: 'Whether the operation succeeded',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'added'].includes(key)),
    ),
  )
  .annotate({
    description: 'Response for adding an email to the rejection blacklist',
    jsonSchemaExamples: [{ email: 'user@example.com', added: true }],
  })
  .annotate({ identifier: 'RejectsAddResponse' })

export type RejectsAddResponse = Schema.Schema.Type<typeof RejectsAddResponseSchema>

export const RejectsAddSmsRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      phone: Schema.String.annotate({
        description: 'A phone number to block in E.164 format',
        jsonSchemaExamples: ['+12025551234'],
      }),
      comment: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional comment describing the rejection',
          jsonSchemaExamples: ['Manually blocked due to spam'],
        }),
      ),
      subaccount: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'An optional unique identifier for the subaccount to limit the denylist entry',
          jsonSchemaExamples: ['cust-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phone', 'comment', 'subaccount'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding a phone number to the SMS rejection denylist',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        phone: '+12025551234',
        comment: 'Manually blocked due to spam',
        subaccount: 'cust-123',
      },
    ],
  })
  .annotate({ identifier: 'RejectsAddSmsRequest' })

export type RejectsAddSmsRequest = Schema.Schema.Type<typeof RejectsAddSmsRequestSchema>

export const RejectsSmsRejectSchema = Schema.StructWithRest(
  Schema.Struct({
    phone: Schema.String.annotate({
      description: 'The phone number you provided',
      jsonSchemaExamples: ['+12025551234'],
    }),
    added: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the add operation succeeded' }),
    ),
    deleted: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the delete operation succeeded' }),
    ),
    subaccount: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The subaccount denylist that the phone number was affected in, if any',
        jsonSchemaExamples: ['cust-123'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phone', 'added', 'deleted', 'subaccount'].includes(key)),
    ),
  )
  .annotate({
    description: 'Response for adding or deleting a phone number from the SMS rejection denylist',
    jsonSchemaExamples: [{ phone: '+12025551234', added: true }],
  })
  .annotate({ identifier: 'RejectsSmsReject' })

export type RejectsSmsReject = Schema.Schema.Type<typeof RejectsSmsRejectSchema>

export const RejectsAddSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsAddSmsResponse = Schema.Schema.Type<typeof RejectsAddSmsResponseSchema>

export const RejectsDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'An email address to remove from the blacklist',
        jsonSchemaExamples: ['user@example.com'],
      }),
      subaccount: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'An optional unique identifier for the subaccount to limit the blacklist deletion',
          jsonSchemaExamples: ['cust-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'subaccount'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting an email from the rejection blacklist',
    jsonSchemaExamples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com', subaccount: 'cust-123' },
    ],
  })
  .annotate({ identifier: 'RejectsDeleteRequest' })

export type RejectsDeleteRequest = Schema.Schema.Type<typeof RejectsDeleteRequestSchema>

export const RejectsDeleteResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'The email address that was removed from the blacklist',
      jsonSchemaExamples: ['user@example.com'],
    }),
    deleted: Schema.Boolean.annotate({
      description: 'Whether the address was deleted successfully',
      jsonSchemaExamples: [true],
    }),
    subaccount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The subaccount blacklist that the address was removed from, if any',
        jsonSchemaExamples: ['cust-123'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'deleted', 'subaccount'].includes(key)),
    ),
  )
  .annotate({
    description: 'Response for deleting an email from the rejection blacklist',
    jsonSchemaExamples: [{ email: 'user@example.com', deleted: true, subaccount: 'cust-123' }],
  })
  .annotate({ identifier: 'RejectsDeleteResponse' })

export type RejectsDeleteResponse = Schema.Schema.Type<typeof RejectsDeleteResponseSchema>

export const RejectsDeleteSmsRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      phone: Schema.String.annotate({
        description: 'A phone number in E.164 format',
        jsonSchemaExamples: ['+12025551234'],
      }),
      subaccount: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'An optional unique identifier for the subaccount to limit the denylist deletion',
          jsonSchemaExamples: ['cust-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phone', 'subaccount'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a phone number from the SMS rejection denylist',
    jsonSchemaExamples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', phone: '+12025551234', subaccount: 'cust-123' },
    ],
  })
  .annotate({ identifier: 'RejectsDeleteSmsRequest' })

export type RejectsDeleteSmsRequest = Schema.Schema.Type<typeof RejectsDeleteSmsRequestSchema>

export const RejectsDeleteSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsDeleteSmsResponse = Schema.Schema.Type<typeof RejectsDeleteSmsResponseSchema>

export const RejectsListRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional email address to search by',
          jsonSchemaExamples: ['user@example.com'],
        }),
      ),
      include_expired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to include rejections that have already expired',
          jsonSchemaExamples: [false],
        }),
      ),
      subaccount: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'An optional unique identifier for the subaccount to limit the blacklist',
          jsonSchemaExamples: ['cust-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'include_expired', 'subaccount'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for retrieving email rejection blacklist',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        include_expired: false,
        subaccount: 'cust-123',
      },
    ],
  })
  .annotate({ identifier: 'RejectsListRequest' })

export type RejectsListRequest = Schema.Schema.Type<typeof RejectsListRequestSchema>

export const RejectsListResponseSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The email that is blocked',
        jsonSchemaExamples: ['user@example.com'],
      }),
      reason: Schema.Literals(['hard-bounce', 'soft-bounce', 'spam', 'unsub', 'custom']).annotate({
        description: 'The type of event that caused this rejection',
        jsonSchemaExamples: ['hard-bounce'],
      }),
      detail: Schema.String.annotate({
        description:
          'Extended details about the event, such as the SMTP diagnostic for bounces or the comment for manually-created rejections',
        jsonSchemaExamples: ['550 5.1.1 User unknown'],
      }),
      created_at: Schema.String.check(
        Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
      ).annotate({
        description: 'When the email was added to the blocklist',
        jsonSchemaExamples: ['2023-01-15 10:30:00'],
      }),
      last_event_at: Schema.String.check(
        Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
      ).annotate({
        description:
          'The timestamp of the most recent event that either created or renewed this rejection',
        jsonSchemaExamples: ['2023-01-15 10:30:00'],
      }),
      expires_at: Schema.String.check(
        Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
      ).annotate({
        description: 'When the blocklist entry will expire (this may be in the past)',
        jsonSchemaExamples: ['2023-02-15 10:30:00'],
      }),
      expired: Schema.Boolean.annotate({
        description: 'Whether the blocklist entry has expired',
        jsonSchemaExamples: [false],
      }),
      sender: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: "The sender's email address",
                jsonSchemaExamples: ['sender@example.com'],
              }),
            ),
            created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
              ).annotate({
                description:
                  'The date and time that the sender was first seen by Mandrill as a UTC date string in YYYY-MM-DD HH:MM:SS format',
                jsonSchemaExamples: ['2023-01-01 00:00:00'],
              }),
            ),
            sent: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of messages sent by this sender',
                jsonSchemaExamples: [100],
              }),
            ),
            hard_bounces: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of hard bounces by messages by this sender',
                jsonSchemaExamples: [5],
              }),
            ),
            soft_bounces: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of soft bounces by messages by this sender',
                jsonSchemaExamples: [2],
              }),
            ),
            rejects: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of rejected messages by this sender',
                jsonSchemaExamples: [7],
              }),
            ),
            complaints: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The total number of spam complaints received for messages by this sender',
                jsonSchemaExamples: [1],
              }),
            ),
            unsubs: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The total number of unsubscribe requests received for messages by this sender',
                jsonSchemaExamples: [3],
              }),
            ),
          }),
        ).annotate({
          description: 'The sender that this blocklist entry applies to, or null if none',
        }),
      ),
      subaccount: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The subaccount that this denylist entry applies to, or null if none',
          jsonSchemaExamples: ['subaccount-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'email',
          'reason',
          'detail',
          'created_at',
          'last_event_at',
          'expires_at',
          'expired',
          'sender',
          'subaccount',
        ].includes(key),
      ),
    ),
  ),
)
  .annotate({
    description: 'Response containing up to 1000 rejection blacklist entries',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'RejectsListResponse' })

export type RejectsListResponse = Schema.Schema.Type<typeof RejectsListResponseSchema>

export const RejectsListSmsRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional phone number to search by in E.164 format',
          jsonSchemaExamples: ['+12025551234'],
        }),
      ),
      include_expired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to include rejections that have already expired',
          jsonSchemaExamples: [false],
        }),
      ),
      subaccount: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'An optional unique identifier for the subaccount to limit the denylist',
          jsonSchemaExamples: ['cust-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phone', 'include_expired', 'subaccount'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for retrieving the SMS rejection denylist',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        phone: '+12025551234',
        include_expired: false,
        subaccount: 'cust-123',
      },
    ],
  })
  .annotate({ identifier: 'RejectsListSmsRequest' })

export type RejectsListSmsRequest = Schema.Schema.Type<typeof RejectsListSmsRequestSchema>

export const RejectsListSmsResponseSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      phone: Schema.String.annotate({
        description: 'The phone number on the denylist',
        jsonSchemaExamples: ['+12025551234'],
      }),
      created_at: Schema.String.check(
        Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
      ).annotate({
        description: 'The date and time that the entry was created',
        jsonSchemaExamples: ['2023-01-15 10:30:00'],
      }),
      expires_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
        ).annotate({
          description: 'The date and time that the entry expires',
          jsonSchemaExamples: ['2023-02-15 10:30:00'],
        }),
      ),
      expired: Schema.Boolean.annotate({
        description: 'Whether the entry has expired',
        jsonSchemaExamples: [false],
      }),
      subaccount: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The subaccount that the entry belongs to',
          jsonSchemaExamples: ['cust-123'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['phone', 'created_at', 'expires_at', 'expired', 'subaccount'].includes(key),
      ),
    ),
  ),
)
  .annotate({
    description: 'Response containing up to 1000 SMS rejection denylist entries',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'RejectsListSmsResponse' })

export type RejectsListSmsResponse = Schema.Schema.Type<typeof RejectsListSmsResponseSchema>

export const SendersAddDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    domain: Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['example.com'] }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for adding a sender domain.' })
  .annotate({ identifier: 'SendersAddDomainRequest' })

export type SendersAddDomainRequest = Schema.Schema.Type<typeof SendersAddDomainRequestSchema>

export const VerificationDetailSchema = Schema.Struct({
  valid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this verification is valid.' }),
  ),
  valid_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that this verification was last tested.' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An error message indicating why the verification failed.',
    }),
  ),
})
  .annotate({ description: 'Details about the verification status of a domain.' })
  .annotate({ identifier: 'VerificationDetail' })

export type VerificationDetail = Schema.Schema.Type<typeof VerificationDetailSchema>

export const DmarcDetailSchema = Schema.Struct({
  valid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this verification is valid.' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An error message indicating why the verification failed.',
    }),
  ),
})
  .annotate({ description: 'Details about the DMARC status of a domain.' })
  .annotate({ identifier: 'DmarcDetail' })

export type DmarcDetail = Schema.Schema.Type<typeof DmarcDetailSchema>

export const SendersSenderDomainSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ).annotate({ jsonSchemaExamples: ['example.com'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the sending domain was first seen.' }),
  ),
  last_tested_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the sending domain was last tested.' }),
  ),
  spf: Schema.optionalKey(
    VerificationDetailSchema.annotate({ description: "Details about the domain's SPF record." }),
  ),
  dkim: Schema.optionalKey(
    VerificationDetailSchema.annotate({ description: "Details about the domain's DKIM record." }),
  ),
  dkim2: Schema.optionalKey(
    VerificationDetailSchema.annotate({
      description: "Details about the domain's second DKIM record.",
    }),
  ),
  dmarc: Schema.optionalKey(
    DmarcDetailSchema.annotate({ description: "Details about the domain's DMARC record." }),
  ),
  verified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the sending domain was verified.' }),
  ),
  valid_signing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this domain can be used to sign messages.' }),
  ),
  verify_txt_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key for the TXT record used to verify the domain.',
    }),
  ),
})
  .annotate({
    description: 'A domain used for sending by the account, including verification status.',
  })
  .annotate({ identifier: 'SendersSenderDomain' })

export type SendersSenderDomain = Schema.Schema.Type<typeof SendersSenderDomainSchema>

export const SendersAddDomainResponseSchema = SendersSenderDomainSchema

export type SendersAddDomainResponse = Schema.Schema.Type<typeof SendersAddDomainResponseSchema>

export const SendersCheckDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    domain: Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['example.com'] }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for checking a sender domain.' })
  .annotate({ identifier: 'SendersCheckDomainRequest' })

export type SendersCheckDomainRequest = Schema.Schema.Type<typeof SendersCheckDomainRequestSchema>

export const SendersCheckDomainResponseSchema = SendersSenderDomainSchema

export type SendersCheckDomainResponse = Schema.Schema.Type<typeof SendersCheckDomainResponseSchema>

export const SendersDeleteDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.Struct({
    domain: Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'the domain name to delete', jsonSchemaExamples: ['example.com'] }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Request body for deleting a sender domain.' })
  .annotate({ identifier: 'SendersDeleteDomainRequest' })

export type SendersDeleteDomainRequest = Schema.Schema.Type<typeof SendersDeleteDomainRequestSchema>

export const SendersDeleteDomainResponseSchema = SendersSenderDomainSchema

export type SendersDeleteDomainResponse = Schema.Schema.Type<
  typeof SendersDeleteDomainResponseSchema
>

export const SendersDomainsRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing sender domains',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'SendersDomainsRequest' })

export type SendersDomainsRequest = Schema.Schema.Type<typeof SendersDomainsRequestSchema>

export const SendersDomainsResponseSchema = Schema.Array(SendersSenderDomainSchema)
  .annotate({
    description: 'Array of sender domain information for each sending domain used by the account',
  })
  .annotate({ identifier: 'SendersDomainsResponse' })

export type SendersDomainsResponse = Schema.Schema.Type<typeof SendersDomainsResponseSchema>

export const SendersHourStatSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'UTC hour in YYYY-MM-DD HH:MM:SS',
      jsonSchemaExamples: ['2013-01-01 15:30:27'],
    }),
  ),
  sent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hard_bounces: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  soft_bounces: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rejects: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  complaints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  opens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unique_opens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unique_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'Hourly stats row for a sender over the last 30 days.' })
  .annotate({ identifier: 'SendersHourStat' })

export type SendersHourStat = Schema.Schema.Type<typeof SendersHourStatSchema>

export const SendersInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      address: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The email address of the sender',
        jsonSchemaExamples: ['sender.example@mandrillapp.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['address'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for retrieving detailed information about a single sender',
    jsonSchemaExamples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' },
    ],
  })
  .annotate({ identifier: 'SendersInfoRequest' })

export type SendersInfoRequest = Schema.Schema.Type<typeof SendersInfoRequestSchema>

export const SendersInfoResponseSchema = (() => {
  const M0 = SenderSchema
  const M1 = Schema.Struct({
    stats: Schema.optionalKey(
      Schema.Struct({
        today: Schema.optionalKey(StatsWindowSchema),
        last_7_days: Schema.optionalKey(StatsWindowSchema),
        last_30_days: Schema.optionalKey(StatsWindowSchema),
        last_60_days: Schema.optionalKey(StatsWindowSchema),
        last_90_days: Schema.optionalKey(StatsWindowSchema),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Detailed sender info including time-window stats.' })
  .annotate({ identifier: 'SendersInfoResponse' })

export type SendersInfoResponse = Schema.Schema.Type<typeof SendersInfoResponseSchema>

export const SendersListRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing senders used by this account',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'SendersListRequest' })

export type SendersListRequest = Schema.Schema.Type<typeof SendersListRequestSchema>

export const SendersListResponseSchema = Schema.Array(SenderSchema)
  .annotate({
    description: 'Array of sender information for each sending address used by the account',
  })
  .annotate({ identifier: 'SendersListResponse' })

export type SendersListResponse = Schema.Schema.Type<typeof SendersListResponseSchema>

export const SendersTimeSeriesRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      address: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The email address of the sender',
        jsonSchemaExamples: ['sender.example@mandrillapp.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['address'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for retrieving hourly stats for a sender',
    jsonSchemaExamples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' },
    ],
  })
  .annotate({ identifier: 'SendersTimeSeriesRequest' })

export type SendersTimeSeriesRequest = Schema.Schema.Type<typeof SendersTimeSeriesRequestSchema>

export const SendersTimeSeriesResponseSchema = Schema.Array(SendersHourStatSchema)
  .annotate({ description: 'Array of hourly stats for a sender over the last 30 days' })
  .annotate({ identifier: 'SendersTimeSeriesResponse' })

export type SendersTimeSeriesResponse = Schema.Schema.Type<typeof SendersTimeSeriesResponseSchema>

export const SendersVerifyDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'A domain name at which you can receive email',
        jsonSchemaExamples: ['example.com'],
      }),
      mailbox: Schema.String.annotate({
        description: 'A mailbox at the domain where the verification email should be sent',
        jsonSchemaExamples: ['postmaster'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['domain', 'mailbox'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for sending a verification email to verify ownership of a domain',
    jsonSchemaExamples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'example.com', mailbox: 'postmaster' },
    ],
  })
  .annotate({ identifier: 'SendersVerifyDomainRequest' })

export type SendersVerifyDomainRequest = Schema.Schema.Type<typeof SendersVerifyDomainRequestSchema>

export const SendersVerifyDomainResponseSchema = Schema.Struct({
  status: Schema.Literals(['sent', 'already_verified']),
  domain: Schema.String.check(
    Schema.isPattern(
      /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
    ),
  ),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
})
  .annotate({
    description: 'Result of a sender domain verification email request.',
    jsonSchemaExamples: [
      { status: 'sent', domain: 'example.com', email: 'postmaster@example.com' },
    ],
  })
  .annotate({ identifier: 'SendersVerifyDomainResponse' })

export type SendersVerifyDomainResponse = Schema.Schema.Type<
  typeof SendersVerifyDomainResponseSchema
>

export const SubaccountsAddRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'A unique identifier for the subaccount to be used in sending calls',
        jsonSchemaExamples: ['cust-123'],
      }),
      name: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ).annotate({
          description: 'An optional display name to further identify the subaccount',
          jsonSchemaExamples: ['ABC Widgets, Inc.'],
        }),
      ),
      notes: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional extra text to associate with the subaccount',
          jsonSchemaExamples: ['Free plan user, signed up on 2013-01-01 12:00:00'],
        }),
      ),
      custom_quota: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ).annotate({
          description:
            'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
          jsonSchemaExamples: [null],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'notes', 'custom_quota'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for creating a new subaccount',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 'cust-123',
        name: 'ABC Widgets, Inc.',
        notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
        custom_quota: null,
      },
    ],
  })
  .annotate({ identifier: 'SubaccountsAddRequest' })

export type SubaccountsAddRequest = Schema.Schema.Type<typeof SubaccountsAddRequestSchema>

export const SubaccountsSubaccountSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'Unique identifier for the subaccount',
    jsonSchemaExamples: ['4532345'],
  }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional display name for the subaccount',
      jsonSchemaExamples: ['My Subaccount'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
  ).annotate({
    description: 'Date and time the subaccount was created in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:48:02.82578'],
  }),
  first_sent_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
    ).annotate({
      description:
        'Date and time that the subaccount first sent as a UTC string in YYYY-MM-DD HH:MM:SS format',
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.Literals(['active', 'paused']).annotate({
    description: 'Current sending status of the subaccount',
    jsonSchemaExamples: ['active'],
  }),
  reputation: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).annotate({
    description: 'Subaccount reputation on a scale from 0 to 100',
    jsonSchemaExamples: [33],
  }),
  sent_weekly: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of emails the subaccount has sent so far this week (weeks start on midnight Monday, UTC)',
    jsonSchemaExamples: [0],
  }),
  sent_monthly: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of emails the subaccount has sent so far this month (months start on midnight of the 1st, UTC)',
    jsonSchemaExamples: [0],
  }),
  sent_total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of emails the subaccount has sent since it was created',
    jsonSchemaExamples: [0],
  }),
  custom_quota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Optional manual hourly quota for the subaccount. Only present when explicitly set during creation/update',
    }),
  ),
})
  .annotate({
    description:
      'Basic subaccount information returned by most operations (add, update, delete, pause, resume, list)',
  })
  .annotate({ identifier: 'SubaccountsSubaccount' })

export type SubaccountsSubaccount = Schema.Schema.Type<typeof SubaccountsSubaccountSchema>

export const SubaccountsAddResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsAddResponse = Schema.Schema.Type<typeof SubaccountsAddResponseSchema>

export const SubaccountsDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the subaccount to delete',
        jsonSchemaExamples: ['cust-123'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a subaccount',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })
  .annotate({ identifier: 'SubaccountsDeleteRequest' })

export type SubaccountsDeleteRequest = Schema.Schema.Type<typeof SubaccountsDeleteRequestSchema>

export const SubaccountsDeleteResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsDeleteResponse = Schema.Schema.Type<typeof SubaccountsDeleteResponseSchema>

export const SubaccountsInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the subaccount to query',
        jsonSchemaExamples: ['cust-123'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for subaccount operations requiring only a subaccount ID',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })
  .annotate({ identifier: 'SubaccountsInfoRequest' })

export type SubaccountsInfoRequest = Schema.Schema.Type<typeof SubaccountsInfoRequestSchema>

export const SubaccountsInfoResponseSchema = (() => {
  const M0 = SubaccountsSubaccountSchema
  const M1 = Schema.Struct({
    sent_hourly: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails the subaccount has sent in the last hour',
      jsonSchemaExamples: [0],
    }),
    hourly_quota: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Current hourly quota for the subaccount, either manual or reputation-based',
      jsonSchemaExamples: [250],
    }),
    notes: Schema.String.annotate({
      description: 'Optional extra text to associate with the subaccount',
      jsonSchemaExamples: [''],
    }),
    last_30_days: StatsWindowSchema.annotate({
      description: 'Sending statistics for this subaccount in the last 30 days',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Complete subaccount information including sending statistics and configuration (returned by info endpoint)',
  })
  .annotate({ identifier: 'SubaccountsInfoResponse' })

export type SubaccountsInfoResponse = Schema.Schema.Type<typeof SubaccountsInfoResponseSchema>

export const SubaccountsListRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      q: Schema.optionalKey(
        Schema.String.annotate({
          description: "An optional prefix to filter the subaccounts' ids and names",
          jsonSchemaExamples: ['cust-1'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['q'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for listing subaccounts, optionally filtered by a prefix',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', q: 'cust-1' }],
  })
  .annotate({ identifier: 'SubaccountsListRequest' })

export type SubaccountsListRequest = Schema.Schema.Type<typeof SubaccountsListRequestSchema>

export const SubaccountsListResponseSchema = Schema.Array(SubaccountsSubaccountSchema)
  .annotate({ description: 'List of subaccounts for the account, up to a maximum of 1,000' })
  .annotate({ identifier: 'SubaccountsListResponse' })

export type SubaccountsListResponse = Schema.Schema.Type<typeof SubaccountsListResponseSchema>

export const SubaccountsPauseRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the subaccount to pause',
        jsonSchemaExamples: ['cust-123'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for pausing a subaccount',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })
  .annotate({ identifier: 'SubaccountsPauseRequest' })

export type SubaccountsPauseRequest = Schema.Schema.Type<typeof SubaccountsPauseRequestSchema>

export const SubaccountsPauseResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsPauseResponse = Schema.Schema.Type<typeof SubaccountsPauseResponseSchema>

export const SubaccountsResumeRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the subaccount to resume',
        jsonSchemaExamples: ['cust-123'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for resuming a paused subaccount',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  })
  .annotate({ identifier: 'SubaccountsResumeRequest' })

export type SubaccountsResumeRequest = Schema.Schema.Type<typeof SubaccountsResumeRequestSchema>

export const SubaccountsResumeResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsResumeResponse = Schema.Schema.Type<typeof SubaccountsResumeResponseSchema>

export const SubaccountsUpdateRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the subaccount to update',
        jsonSchemaExamples: ['cust-123'],
      }),
      name: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ).annotate({
          description: 'An optional display name to further identify the subaccount',
          jsonSchemaExamples: ['ABC Widgets, Inc.'],
        }),
      ),
      notes: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional extra text to associate with the subaccount',
          jsonSchemaExamples: ['Free plan user, signed up on 2013-01-01 12:00:00'],
        }),
      ),
      custom_quota: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ).annotate({
          description:
            'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
          jsonSchemaExamples: [null],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'notes', 'custom_quota'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for updating an existing subaccount',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 'cust-123',
        name: 'ABC Widgets, Inc.',
        notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
        custom_quota: null,
      },
    ],
  })
  .annotate({ identifier: 'SubaccountsUpdateRequest' })

export type SubaccountsUpdateRequest = Schema.Schema.Type<typeof SubaccountsUpdateRequestSchema>

export const SubaccountsUpdateResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsUpdateResponse = Schema.Schema.Type<typeof SubaccountsUpdateResponseSchema>

export const TagsAllTimeSeriesRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for retrieving time series data for all tags',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'TagsAllTimeSeriesRequest' })

export type TagsAllTimeSeriesRequest = Schema.Schema.Type<typeof TagsAllTimeSeriesRequestSchema>

export const TagsTagTimeSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    sent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails sent during the hour',
    }),
    hard_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails that hard bounced during the hour',
    }),
    soft_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails that soft bounced during the hour',
    }),
    rejects: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails rejected during the hour',
    }),
    complaints: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of spam complaints received during the hour',
    }),
    unsubs: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unsubscribe requests received during the hour',
    }),
    opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of emails opened during the hour',
    }),
    unique_opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique opens generated by messages sent during the hour',
    }),
    clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of tracked URLs clicked during the hour',
    }),
    unique_clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of unique clicks generated by messages sent during the hour',
    }),
    time: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)).annotate({
      description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
      jsonSchemaExamples: ['2025-08-29 15:00:00'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'sent',
          'hard_bounces',
          'soft_bounces',
          'rejects',
          'complaints',
          'unsubs',
          'opens',
          'unique_opens',
          'clicks',
          'unique_clicks',
          'time',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Hourly statistics for a tag in a specific time period' })
  .annotate({ identifier: 'TagsTagTimeSeries' })

export type TagsTagTimeSeries = Schema.Schema.Type<typeof TagsTagTimeSeriesSchema>

export const TagsTimeSeriesWithTagSchema = (() => {
  const M0 = TagsTagTimeSeriesSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['tag'].every((key) => key in input)))
  const M2 = Schema.Struct({
    tag: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Tag name for this time series entry',
        jsonSchemaExamples: ['test'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Hourly statistics for a tag in a specific time period, including the tag name',
  })
  .annotate({ identifier: 'TagsTimeSeriesWithTag' })

export type TagsTimeSeriesWithTag = Schema.Schema.Type<typeof TagsTimeSeriesWithTagSchema>

export const TagsAllTimeSeriesResponseSchema = Schema.Array(TagsTimeSeriesWithTagSchema)
  .annotate({ description: 'Array of hourly stats across all tags for the last 30 days' })
  .annotate({ identifier: 'TagsAllTimeSeriesResponse' })

export type TagsAllTimeSeriesResponse = Schema.Schema.Type<typeof TagsAllTimeSeriesResponseSchema>

export const TagsDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['tag'].every((key) => key in input)),
    Schema.makeFilter((input) => Object.keys(input).length === 0),
  )
  const M2 = Schema.Struct({
    tag: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An existing tag name',
        jsonSchemaExamples: ['example-tag'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a tag',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  })
  .annotate({ identifier: 'TagsDeleteRequest' })

export type TagsDeleteRequest = Schema.Schema.Type<typeof TagsDeleteRequestSchema>

export const TagsDeleteResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.String.annotate({
      description: 'The name of the tag that was deleted',
      jsonSchemaExamples: ['example-tag'],
    }),
    sent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of emails sent with this tag before deletion',
    }),
    hard_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of hard bounces for emails with this tag before deletion',
    }),
    soft_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of soft bounces for emails with this tag before deletion',
    }),
    rejects: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of rejected emails with this tag before deletion',
    }),
    complaints: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of spam complaints for emails with this tag before deletion',
    }),
    unsubs: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unsubscribe requests for emails with this tag before deletion',
    }),
    opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of times emails with this tag were opened before deletion',
    }),
    clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of tracked URLs clicked in emails with this tag before deletion',
    }),
    unique_opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique opens for emails with this tag before deletion',
    }),
    unique_clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique clicks for emails with this tag before deletion',
    }),
    reputation: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Final reputation score of the tag before deletion' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'tag',
          'sent',
          'hard_bounces',
          'soft_bounces',
          'rejects',
          'complaints',
          'unsubs',
          'opens',
          'clicks',
          'unique_opens',
          'unique_clicks',
          'reputation',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Response containing information about a deleted tag including its final statistics',
  })
  .annotate({ identifier: 'TagsDeleteResponse' })

export type TagsDeleteResponse = Schema.Schema.Type<typeof TagsDeleteResponseSchema>

export const TagsInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['tag'].every((key) => key in input)),
    Schema.makeFilter((input) => Object.keys(input).length === 0),
  )
  const M2 = Schema.Struct({
    tag: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An existing tag name',
        jsonSchemaExamples: ['example-tag'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for getting tag info',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  })
  .annotate({ identifier: 'TagsInfoRequest' })

export type TagsInfoRequest = Schema.Schema.Type<typeof TagsInfoRequestSchema>

export const TagsInfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.String.annotate({ description: 'Tag name', jsonSchemaExamples: ['test'] }),
    sent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of emails sent with this tag',
    }),
    hard_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of hard bounces for emails with this tag',
    }),
    soft_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of soft bounces for emails with this tag',
    }),
    rejects: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of rejected emails with this tag',
    }),
    complaints: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of spam complaints for emails with this tag',
    }),
    unsubs: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unsubscribe requests for emails with this tag',
    }),
    opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of times emails with this tag have been opened',
    }),
    clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of tracked URLs clicked in emails with this tag',
    }),
    unique_opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique opens for emails with this tag',
    }),
    unique_clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique clicks for emails with this tag',
    }),
    reputation: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Tag reputation score on scale 0-100' }),
    stats: Schema.Struct({
      today: StatsWindowSchema,
      last_7_days: StatsWindowSchema,
      last_30_days: StatsWindowSchema,
      last_60_days: StatsWindowSchema,
      last_90_days: StatsWindowSchema,
    }).annotate({
      description: "Aggregate summary of the tag's sending stats across different time windows",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'tag',
          'sent',
          'hard_bounces',
          'soft_bounces',
          'rejects',
          'complaints',
          'unsubs',
          'opens',
          'clicks',
          'unique_opens',
          'unique_clicks',
          'reputation',
          'stats',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Detailed tag information including aggregate statistics across different time windows',
  })
  .annotate({ identifier: 'TagsInfoResponse' })

export type TagsInfoResponse = Schema.Schema.Type<typeof TagsInfoResponseSchema>

export const TagsListRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing all user-defined tags',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'TagsListRequest' })

export type TagsListRequest = Schema.Schema.Type<typeof TagsListRequestSchema>

export const TagsTagSchema = Schema.StructWithRest(
  Schema.Struct({
    user_id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'User ID associated with this tag',
    }),
    tag: Schema.String.annotate({ description: 'Tag name', jsonSchemaExamples: ['test'] }),
    sent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of emails sent with this tag',
    }),
    hard_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of hard bounces for emails with this tag',
    }),
    soft_bounces: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of soft bounces for emails with this tag',
    }),
    rejects: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of rejected emails with this tag',
    }),
    complaints: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of spam complaints for emails with this tag',
    }),
    unsubs: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unsubscribe requests for emails with this tag',
    }),
    opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of times emails with this tag have been opened',
    }),
    clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of tracked URLs clicked in emails with this tag',
    }),
    content_reviews: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of content reviews for this tag',
    }),
    content_rejections: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of content rejections for this tag',
    }),
    reject_resets: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of reject resets for this tag',
    }),
    unique_opens: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique opens for emails with this tag',
    }),
    unique_clicks: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique clicks for emails with this tag',
    }),
    reputation: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Tag reputation score on scale 0-100' }),
    confidence: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Confidence score for this tag' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'user_id',
          'tag',
          'sent',
          'hard_bounces',
          'soft_bounces',
          'rejects',
          'complaints',
          'unsubs',
          'opens',
          'clicks',
          'content_reviews',
          'content_rejections',
          'reject_resets',
          'unique_opens',
          'unique_clicks',
          'reputation',
          'confidence',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Tag information including sending statistics and reputation metrics' })
  .annotate({ identifier: 'TagsTag' })

export type TagsTag = Schema.Schema.Type<typeof TagsTagSchema>

export const TagsListResponseSchema = Schema.Array(TagsTagSchema)
  .annotate({ description: 'Array of tags used in the account' })
  .annotate({ identifier: 'TagsListResponse' })

export type TagsListResponse = Schema.Schema.Type<typeof TagsListResponseSchema>

export const TagsTimeSeriesRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['tag'].every((key) => key in input)),
    Schema.makeFilter((input) => Object.keys(input).length === 0),
  )
  const M2 = Schema.Struct({
    tag: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An existing tag name',
        jsonSchemaExamples: ['example-tag'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for getting tag time series data',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  })
  .annotate({ identifier: 'TagsTimeSeriesRequest' })

export type TagsTimeSeriesRequest = Schema.Schema.Type<typeof TagsTimeSeriesRequestSchema>

export const TagsTimeSeriesResponseSchema = Schema.Array(TagsTagTimeSeriesSchema)
  .annotate({ description: 'Array of hourly stats for the last 30 days for a tag' })
  .annotate({ identifier: 'TagsTimeSeriesResponse' })

export type TagsTimeSeriesResponse = Schema.Schema.Type<typeof TagsTimeSeriesResponseSchema>

export const TemplatesAddRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name for the new template - must be unique',
        jsonSchemaExamples: ['Example Template'],
      }),
      from_email: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ).annotate({
          description: 'Default sending address for emails sent using this template',
          jsonSchemaExamples: ['sender@example.com'],
        }),
      ),
      from_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Default from name to be used',
          jsonSchemaExamples: ['Example Name'],
        }),
      ),
      subject: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Default subject line to be used',
          jsonSchemaExamples: ['Welcome to our service'],
        }),
      ),
      code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'HTML code for the template with mc:edit attributes for editable elements',
          jsonSchemaExamples: ['<div>example code</div>'],
        }),
      ),
      text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Default text part to be used when sending with this template',
          jsonSchemaExamples: ['Example text content'],
        }),
      ),
      publish: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Set to false to add a draft template without publishing',
        jsonSchemaExamples: [false],
      }),
      labels: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        )
          .check(Schema.isMaxLength(10))
          .annotate({
            description: 'Optional array of up to 10 labels to use for filtering templates',
            jsonSchemaExamples: [['example-label']],
          }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'from_email',
          'from_name',
          'subject',
          'code',
          'text',
          'publish',
          'labels',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding a new template',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'TemplatesAddRequest' })

export type TemplatesAddRequest = Schema.Schema.Type<typeof TemplatesAddRequestSchema>

export const TemplatesTemplateSchema = Schema.Struct({
  slug: Schema.String.annotate({
    description: 'Immutable unique identifier for the template',
    jsonSchemaExamples: ['test-template'],
  }),
  name: Schema.String.annotate({
    description: 'Human-readable name of the template',
    jsonSchemaExamples: ['test-template'],
  }),
  labels: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  )
    .check(Schema.isMaxLength(10))
    .annotate({ description: 'Array of labels for filtering templates', jsonSchemaExamples: [[]] }),
  code: Schema.NullOr(Schema.String).annotate({
    description: 'Draft HTML code for the template with mc:edit attributes',
    jsonSchemaExamples: ['<p>test</p>'],
  }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'Draft default subject line',
    jsonSchemaExamples: ['test'],
  }),
  from_email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description: 'Draft default sending address',
    jsonSchemaExamples: ['test@mailchimp.com'],
  }),
  from_name: Schema.NullOr(Schema.String).annotate({
    description: 'Draft default from name',
    jsonSchemaExamples: ['Freddie'],
  }),
  text: Schema.NullOr(Schema.String).annotate({
    description: 'Draft default text part',
    jsonSchemaExamples: ['test'],
  }),
  publish_name: Schema.String.annotate({
    description: 'Published name of the template',
    jsonSchemaExamples: ['test-template'],
  }),
  publish_code: Schema.NullOr(Schema.String).annotate({
    description: 'Published HTML code for the template',
    jsonSchemaExamples: ['<p>test</p>'],
  }),
  publish_subject: Schema.NullOr(Schema.String).annotate({
    description: 'Published default subject line',
    jsonSchemaExamples: ['test'],
  }),
  publish_from_email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description: 'Published default sending address',
    jsonSchemaExamples: ['test@mailchimp.com'],
  }),
  publish_from_name: Schema.NullOr(Schema.String).annotate({
    description: 'Published default from name',
    jsonSchemaExamples: ['Freddie'],
  }),
  publish_text: Schema.NullOr(Schema.String).annotate({
    description: 'Published default text part',
    jsonSchemaExamples: ['test'],
  }),
  published_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Date and time when template was last published in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40.26276'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40.26277'],
  }),
  draft_updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2025-08-29 18:47:40'],
  }),
  is_broken_template: Schema.Boolean.annotate({
    description: 'Whether the template has broken syntax or references',
    jsonSchemaExamples: [false],
  }),
})
  .annotate({ description: 'Template information including content, metadata, and settings' })
  .annotate({ identifier: 'TemplatesTemplate' })

export type TemplatesTemplate = Schema.Schema.Type<typeof TemplatesTemplateSchema>

export const TemplatesAddResponseSchema = TemplatesTemplateSchema

export type TemplatesAddResponse = Schema.Schema.Type<typeof TemplatesAddResponseSchema>

export const TemplatesDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Immutable slug of an existing template',
        jsonSchemaExamples: ['example-template'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a template',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'example-template' }],
  })
  .annotate({ identifier: 'TemplatesDeleteRequest' })

export type TemplatesDeleteRequest = Schema.Schema.Type<typeof TemplatesDeleteRequestSchema>

export const TemplatesDeleteResponseSchema = TemplatesTemplateSchema

export type TemplatesDeleteResponse = Schema.Schema.Type<typeof TemplatesDeleteResponseSchema>

export const TemplatesInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Immutable name of an existing template',
        jsonSchemaExamples: ['Example Template'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for getting template information',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  })
  .annotate({ identifier: 'TemplatesInfoRequest' })

export type TemplatesInfoRequest = Schema.Schema.Type<typeof TemplatesInfoRequestSchema>

export const TemplatesInfoResponseSchema = TemplatesTemplateSchema

export type TemplatesInfoResponse = Schema.Schema.Type<typeof TemplatesInfoResponseSchema>

export const TemplatesListRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional label to filter the templates',
          jsonSchemaExamples: ['example-label'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['label'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for listing templates',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', label: 'example-label' }],
  })
  .annotate({ identifier: 'TemplatesListRequest' })

export type TemplatesListRequest = Schema.Schema.Type<typeof TemplatesListRequestSchema>

export const TemplatesListResponseSchema = Schema.Array(TemplatesTemplateSchema)
  .annotate({ description: 'Array of templates available to the account' })
  .annotate({ identifier: 'TemplatesListResponse' })

export type TemplatesListResponse = Schema.Schema.Type<typeof TemplatesListResponseSchema>

export const TemplatesPublishRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Immutable name of an existing template',
        jsonSchemaExamples: ['Example Template'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for publishing a template',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  })
  .annotate({ identifier: 'TemplatesPublishRequest' })

export type TemplatesPublishRequest = Schema.Schema.Type<typeof TemplatesPublishRequestSchema>

export const TemplatesPublishResponseSchema = TemplatesTemplateSchema

export type TemplatesPublishResponse = Schema.Schema.Type<typeof TemplatesPublishResponseSchema>

export const TemplateContentSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the mc:edit editable region to inject into',
      jsonSchemaExamples: ['editable'],
    }),
  ),
  content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Content to inject into the editable region',
      jsonSchemaExamples: ['content'],
    }),
  ),
})
  .annotate({
    description:
      'Content injection for template editable regions. Fields are optional to allow empty objects.',
  })
  .annotate({ identifier: 'TemplateContent' })

export type TemplateContent = Schema.Schema.Type<typeof TemplateContentSchema>

export const TemplatesRenderRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      template_name: Schema.String.annotate({
        description: "Immutable name or slug of a template that exists in the user's account",
        jsonSchemaExamples: ['example-template'],
      }),
      template_content: Schema.Array(TemplateContentSchema).annotate({
        description: 'Array of template content to render',
      }),
      merge_vars: Schema.optionalKey(
        Schema.NullOr(Schema.Array(MergeVarSchema)).annotate({
          description: 'Optional merge variables to use for injecting merge field content',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['template_name', 'template_content', 'merge_vars'].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for rendering a template with content and merge variables',
    jsonSchemaExamples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        template_name: 'example-template',
        template_content: [{ name: 'editable', content: 'content' }],
        merge_vars: [{ name: 'merge1', content: 'merge1 content' }],
      },
    ],
  })
  .annotate({ identifier: 'TemplatesRenderRequest' })

export type TemplatesRenderRequest = Schema.Schema.Type<typeof TemplatesRenderRequestSchema>

export const TemplatesRenderResponseSchema = Schema.Struct({
  html: Schema.String.annotate({
    description: 'Rendered HTML as a string with content and merge variables injected',
    jsonSchemaExamples: ['<div>Rendered template content with merge variables</div>'],
  }),
})
  .annotate({ description: 'Result of rendering a template with content and merge variables' })
  .annotate({ identifier: 'TemplatesRenderResponse' })

export type TemplatesRenderResponse = Schema.Schema.Type<typeof TemplatesRenderResponseSchema>

export const TemplatesTemplateHistorySchema = Schema.Struct({
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2013-01-01 15:00:00'],
  }),
  sent: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of emails sent during the hour',
    jsonSchemaExamples: [42],
  }),
  hard_bounces: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of emails that hard bounced during the hour',
    jsonSchemaExamples: [1],
  }),
  soft_bounces: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of emails that soft bounced during the hour',
    jsonSchemaExamples: [2],
  }),
  rejects: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of emails that were rejected during the hour',
    jsonSchemaExamples: [0],
  }),
  complaints: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of spam complaints received during the hour',
    jsonSchemaExamples: [0],
  }),
  opens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of emails opened during the hour',
    jsonSchemaExamples: [15],
  }),
  unique_opens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of unique opens generated by messages sent during the hour',
    jsonSchemaExamples: [12],
  }),
  clicks: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of tracked URLs clicked during the hour',
    jsonSchemaExamples: [8],
  }),
  unique_clicks: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of unique clicks generated by messages sent during the hour',
    jsonSchemaExamples: [5],
  }),
})
  .annotate({ description: 'Hourly statistics for template usage' })
  .annotate({ identifier: 'TemplatesTemplateHistory' })

export type TemplatesTemplateHistory = Schema.Schema.Type<typeof TemplatesTemplateHistorySchema>

export const TemplatesTimeSeriesRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of an existing template',
        jsonSchemaExamples: ['Example Template'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for getting template time series data',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  })
  .annotate({ identifier: 'TemplatesTimeSeriesRequest' })

export type TemplatesTimeSeriesRequest = Schema.Schema.Type<typeof TemplatesTimeSeriesRequestSchema>

export const TemplatesTimeSeriesResponseSchema = Schema.Array(TemplatesTemplateHistorySchema)
  .annotate({ description: 'Array of hourly stats for the last 30 days for a template' })
  .annotate({ identifier: 'TemplatesTimeSeriesResponse' })

export type TemplatesTimeSeriesResponse = Schema.Schema.Type<
  typeof TemplatesTimeSeriesResponseSchema
>

export const TemplatesUpdateRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Immutable name of an existing template',
        jsonSchemaExamples: ['Example Template'],
      }),
      from_email: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ).annotate({
          description: 'New default sending address',
          jsonSchemaExamples: ['sender@example.com'],
        }),
      ),
      from_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'New default from name',
          jsonSchemaExamples: ['Example Name'],
        }),
      ),
      subject: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'New default subject line',
          jsonSchemaExamples: ['Welcome to our service'],
        }),
      ),
      code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'New code for the template',
          jsonSchemaExamples: ['<div>new example code</div>'],
        }),
      ),
      text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'New default text part to be used',
          jsonSchemaExamples: ['Example text content'],
        }),
      ),
      publish: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Set to false to update the draft version without publishing',
        jsonSchemaExamples: [false],
      }),
      labels: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).check(Schema.isMaxLength(10)),
        ).annotate({
          description: 'Optional array of up to 10 labels to use for filtering templates',
          jsonSchemaExamples: [['example-label']],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'from_email',
          'from_name',
          'subject',
          'code',
          'text',
          'publish',
          'labels',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for updating an existing template',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'TemplatesUpdateRequest' })

export type TemplatesUpdateRequest = Schema.Schema.Type<typeof TemplatesUpdateRequestSchema>

export const TemplatesUpdateResponseSchema = TemplatesTemplateSchema

export type TemplatesUpdateResponse = Schema.Schema.Type<typeof TemplatesUpdateResponseSchema>

export const UrlsAddTrackingDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'A domain name to add for tracking',
        jsonSchemaExamples: ['track.example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for adding a tracking domain to your account',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  })
  .annotate({ identifier: 'UrlsAddTrackingDomainRequest' })

export type UrlsAddTrackingDomainRequest = Schema.Schema.Type<
  typeof UrlsAddTrackingDomainRequestSchema
>

export const TrackingDomainSchema = Schema.Struct({
  domain: Schema.String.check(
    Schema.isPattern(
      /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
    ),
  ).annotate({
    description: 'The tracking domain name',
    jsonSchemaExamples: ['track.example.com'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/),
  ).annotate({
    description: 'When the domain was added to the account',
    jsonSchemaExamples: ['2025-08-15 17:01:12.34214'],
  }),
  last_tested_at: Schema.String.check(
    Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/),
  ).annotate({
    description: 'When the domain was last tested for CNAME configuration',
    jsonSchemaExamples: ['2025-08-15 17:01:12.39638'],
  }),
  cname: Schema.Struct({
    valid: Schema.Boolean.annotate({
      description: 'Whether the CNAME record is properly configured',
      jsonSchemaExamples: [false],
    }),
    valid_after: Schema.NullOr(Schema.String).annotate({
      description: 'When the CNAME will be valid (if applicable)',
      jsonSchemaExamples: [null],
    }),
    error: Schema.NullOr(Schema.String).annotate({
      description: 'An error describing the CNAME record, or null if the record is correct',
    }),
  }).annotate({ description: 'CNAME record verification status and details' }),
  valid_tracking: Schema.Boolean.annotate({
    description: 'Whether this domain is ready to be used for tracking',
    jsonSchemaExamples: [false],
  }),
})
  .annotate({ description: 'Tracking domain configuration and verification status' })
  .annotate({ identifier: 'TrackingDomain' })

export type TrackingDomain = Schema.Schema.Type<typeof TrackingDomainSchema>

export const UrlsAddTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsAddTrackingDomainResponse = Schema.Schema.Type<
  typeof UrlsAddTrackingDomainResponseSchema
>

export const UrlsCheckTrackingDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'An existing tracking domain name',
        jsonSchemaExamples: ['track.example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for checking the CNAME settings for a tracking domain',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  })
  .annotate({ identifier: 'UrlsCheckTrackingDomainRequest' })

export type UrlsCheckTrackingDomainRequest = Schema.Schema.Type<
  typeof UrlsCheckTrackingDomainRequestSchema
>

export const UrlsCheckTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsCheckTrackingDomainResponse = Schema.Schema.Type<
  typeof UrlsCheckTrackingDomainResponseSchema
>

export const UrlsDeleteTrackingDomainRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      domain: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({
        description: 'An existing tracking domain name',
        jsonSchemaExamples: ['track.example.com'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a tracking domain from your account',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  })
  .annotate({ identifier: 'UrlsDeleteTrackingDomainRequest' })

export type UrlsDeleteTrackingDomainRequest = Schema.Schema.Type<
  typeof UrlsDeleteTrackingDomainRequestSchema
>

export const UrlsDeleteTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsDeleteTrackingDomainResponse = Schema.Schema.Type<
  typeof UrlsDeleteTrackingDomainResponseSchema
>

export const UrlsTrackingDomainsRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing tracking domains',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'UrlsTrackingDomainsRequest' })

export type UrlsTrackingDomainsRequest = Schema.Schema.Type<typeof UrlsTrackingDomainsRequestSchema>

export const UrlsTrackingDomainsResponseSchema = Schema.Array(TrackingDomainSchema)
  .annotate({ description: 'Array of tracking domains and their status' })
  .annotate({ identifier: 'UrlsTrackingDomainsResponse' })

export type UrlsTrackingDomainsResponse = Schema.Schema.Type<
  typeof UrlsTrackingDomainsResponseSchema
>

export const UsersInfoRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for retrieving user account information',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'UsersInfoRequest' })

export type UsersInfoRequest = Schema.Schema.Type<typeof UsersInfoRequestSchema>

export const UsersInfoResponseSchema = Schema.Struct({
  username: Schema.String.annotate({ description: 'Username for SMTP authentication' }),
  created_at: Schema.String.annotate({
    description: 'Account creation date in UTC YYYY-MM-DD HH:MM:SS format',
    jsonSchemaExamples: ['2013-01-01 15:30:27'],
  }),
  public_id: Schema.String.annotate({ description: 'Unique permanent identifier for this user' }),
  reputation: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({ description: 'User reputation on scale 0-100, 75+ is generally good' }),
  hourly_quota: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Maximum emails delivered per hour. Any emails beyond that will be accepted and queued for later delivery. Users with higher reputations will have higher hourly quotas',
  }),
  backlog: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of emails queued due to quota limits',
  }),
  stats: Schema.Struct({
    today: StatsWindowSchema,
    last_7_days: StatsWindowSchema,
    last_30_days: StatsWindowSchema,
    last_60_days: StatsWindowSchema,
    last_90_days: StatsWindowSchema,
    all_time: StatsWindowSchema,
  }).annotate({ description: 'Aggregate sending statistics across different time windows' }),
})
  .annotate({ description: 'Authenticated user account information including sending stats' })
  .annotate({ identifier: 'UsersInfoResponse' })

export type UsersInfoResponse = Schema.Schema.Type<typeof UsersInfoResponseSchema>

export const UsersPing2RequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for validating an API key with a ping (strict JSON parser version)',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'UsersPing2Request' })

export type UsersPing2Request = Schema.Schema.Type<typeof UsersPing2RequestSchema>

export const UsersPing2ResponseSchema = Schema.declare(
  (input: unknown): input is { PING: 'PONG!' } =>
    typeof input === 'object' &&
    input !== null &&
    !Array.isArray(input) &&
    Object.keys(input).length === 1 &&
    Object.hasOwn(input, 'PING') &&
    Reflect.get(input, 'PING') === 'PONG!',
)
  .annotate({ description: 'Static JSON payload with PING: PONG!' })
  .annotate({ identifier: 'UsersPing2Response' })

export type UsersPing2Response = Schema.Schema.Type<typeof UsersPing2ResponseSchema>

export const UsersPingRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for validating an API key with a ping',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'UsersPingRequest' })

export type UsersPingRequest = Schema.Schema.Type<typeof UsersPingRequestSchema>

export const UsersPingResponseSchema = Schema.Literal('PONG!')
  .annotate({ description: "The string 'PONG!'" })
  .annotate({ identifier: 'UsersPingResponse' })

export type UsersPingResponse = Schema.Schema.Type<typeof UsersPingResponseSchema>

export const UsersSendersRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for retrieving senders associated with this account',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'UsersSendersRequest' })

export type UsersSendersRequest = Schema.Schema.Type<typeof UsersSendersRequestSchema>

export const UsersSendersResponseSchema = Schema.Array(SenderSchema)
  .annotate({
    description: 'Array of sender information for each sending address used by the account',
  })
  .annotate({ identifier: 'UsersSendersResponse' })

export type UsersSendersResponse = Schema.Schema.Type<typeof UsersSendersResponseSchema>

export const WebhooksAddRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['url'].every((key) => key in input)))
  const M2 = Schema.Struct({
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL to POST batches of events' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional description of the webhook',
      }),
    ),
    events: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Optional list of event types that will trigger the webhook',
        jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for creating a new webhook.',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'WebhooksAddRequest' })

export type WebhooksAddRequest = Schema.Schema.Type<typeof WebhooksAddRequestSchema>

export const WebhookSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique identifier for the webhook',
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL where webhook events will be posted',
  }),
  auth_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The key used for webhook authentication',
      jsonSchemaExamples: ['gplJ8yWptFTqCoq5S1SHPA'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional description of the webhook' }),
  ),
  events: Schema.Array(Schema.String).annotate({
    description: 'Array of event types that will trigger the webhook',
    jsonSchemaExamples: [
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
  created_at: Schema.String.check(
    Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/),
  ).annotate({
    description: 'When the webhook was created (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
  }),
  last_sent_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)),
    ).annotate({
      description: 'When the last event was sent to this webhook (UTC YYYY-MM-DD HH:MM:SS)',
    }),
  ),
  batches_sent: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of batches sent to this webhook',
  }),
  events_sent: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of events sent to this webhook',
  }),
  last_error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Last error message received when attempting to call the webhook',
    }),
  ),
})
  .annotate({
    description: 'Webhook configuration for receiving event notifications.',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhooksAddResponseSchema = WebhookSchema

export type WebhooksAddResponse = Schema.Schema.Type<typeof WebhooksAddResponseSchema>

export const WebhooksDeleteRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['id'].every((key) => key in input)))
  const M2 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique identifier of a webhook belonging to this account',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for deleting a webhook.',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }],
  })
  .annotate({ identifier: 'WebhooksDeleteRequest' })

export type WebhooksDeleteRequest = Schema.Schema.Type<typeof WebhooksDeleteRequestSchema>

export const WebhooksDeleteResponseSchema = WebhookSchema

export type WebhooksDeleteResponse = Schema.Schema.Type<typeof WebhooksDeleteResponseSchema>

export const WebhooksInfoRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['id'].every((key) => key in input)))
  const M2 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique identifier of a webhook belonging to this account',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for getting webhook info.',
    jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }],
  })
  .annotate({ identifier: 'WebhooksInfoRequest' })

export type WebhooksInfoRequest = Schema.Schema.Type<typeof WebhooksInfoRequestSchema>

export const WebhooksInfoResponseSchema = WebhookSchema

export type WebhooksInfoResponse = Schema.Schema.Type<typeof WebhooksInfoResponseSchema>

export const WebhooksListRequestSchema = ApiKeySchema.annotate({
  description: 'Request payload for listing all webhooks',
  jsonSchemaExamples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
}).annotate({ identifier: 'WebhooksListRequest' })

export type WebhooksListRequest = Schema.Schema.Type<typeof WebhooksListRequestSchema>

export const WebhooksListResponseSchema = Schema.Array(WebhookSchema)
  .annotate({ description: 'Array of webhooks configured for the account' })
  .annotate({ identifier: 'WebhooksListResponse' })

export type WebhooksListResponse = Schema.Schema.Type<typeof WebhooksListResponseSchema>

export const WebhooksUpdateRequestSchema = (() => {
  const M0 = ApiKeySchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['id', 'url'].every((key) => key in input)))
  const M2 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique identifier of a webhook belonging to this account',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL to POST batches of events' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional description of the webhook',
      }),
    ),
    events: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Optional list of event types that will trigger the webhook',
        jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Request payload for updating an existing webhook.',
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'WebhooksUpdateRequest' })

export type WebhooksUpdateRequest = Schema.Schema.Type<typeof WebhooksUpdateRequestSchema>

export const WebhooksUpdateResponseSchema = WebhookSchema

export type WebhooksUpdateResponse = Schema.Schema.Type<typeof WebhooksUpdateResponseSchema>

export const ExportNotFoundResponse = {
  description: 'Unknown export job',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExportNotFoundErrorSchema)) },
  },
}
export const IPInvalidCustomDnsResponse = {
  description: 'Invalid custom DNS configuration',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(IPInvalidCustomDnsErrorSchema)),
    },
  },
}
export const IPInvalidDeletePoolResponse = {
  description: 'Cannot delete default pool or non-empty pool',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(IPInvalidDeletePoolErrorSchema)),
    },
  },
}
export const IPInvalidEmptyDefaultPoolResponse = {
  description: 'Cannot leave default pool empty',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(IPInvalidEmptyDefaultPoolErrorSchema)),
    },
  },
}
export const IPNotFoundResponse = {
  description: 'Unknown dedicated IP',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(IPNotFoundErrorSchema)) },
  },
}
export const IPOrPoolNotFoundResponse = {
  description: 'Unknown IP or pool',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(IPOrPoolNotFoundErrorSchema)),
    },
  },
}
export const IPPoolNotFoundResponse = {
  description: 'Unknown IP pool',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(IPPoolNotFoundErrorSchema)) },
  },
}
export const InboundDomainNotFoundResponse = {
  description: 'Unknown inbound domain',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(InboundDomainNotFoundErrorSchema)),
    },
  },
}
export const InboundRouteNotFoundResponse = {
  description: 'Unknown inbound route',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(InboundRouteNotFoundErrorSchema)),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'Invalid or missing API key.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidKeyErrorSchema)) },
  },
}
export const MctemplateInvalidVersionResponse = {
  description: 'Invalid mc_template_version parameter',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(MctemplateInvalidVersionErrorSchema)),
    },
  },
}
export const MctemplateNotFoundResponse = {
  description: 'Mailchimp template not found',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(MctemplateNotFoundErrorSchema)),
    },
  },
}
export const MessageNotFoundResponse = {
  description: 'Message not found',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageNotFoundErrorSchema)) },
  },
}
export const MessageServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(MessageServiceUnavailableErrorSchema)),
    },
  },
}
export const MessageSmsSubaccountNotFoundResponse = {
  description: 'Unknown subaccount for SMS message',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(MessageSmsSubaccountNotFoundErrorSchema)),
    },
  },
}
export const MessageSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(MessageSubaccountNotFoundErrorSchema)),
    },
  },
}
export const MessageTemplateOrSubaccountNotFoundResponse = {
  description: 'Template or subaccount not found',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            ErrorSchema.annotate({ description: 'Unknown_Template: Template not found' }),
            ErrorSchema.annotate({ description: 'Unknown_Subaccount: Subaccount not found' }),
          ]),
        ),
      ),
    },
  },
}
export const MetadataNotFoundResponse = {
  description: 'Unknown metadata field',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(MetadataNotFoundErrorSchema)),
    },
  },
}
export const PaymentRequiredResponse = {
  description: 'A paid plan is required to use this feature.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentRequiredErrorSchema)) },
  },
}
export const RejectEmailNotFoundResponse = {
  description: 'Email not found in rejection list or unknown subaccount',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(RejectEmailNotFoundErrorSchema)),
    },
  },
}
export const RejectPhoneNotFoundResponse = {
  description: 'Phone number not found in rejection list or unknown subaccount',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(RejectPhoneNotFoundErrorSchema)),
    },
  },
}
export const RejectSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(RejectSubaccountNotFoundErrorSchema)),
    },
  },
}
export const RateLimitedResponse = {
  description: 'Request rate limit exceeded. Retry after a brief delay.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(RequestLimitExceededErrorSchema)),
    },
  },
}
export const SenderCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified sender domain — please login to confirm deletion',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(SenderCannotDeleteVerifiedErrorSchema)),
    },
  },
}
export const SenderDomainNotFoundResponse = {
  description: 'Unknown sender domain',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(SenderDomainNotFoundErrorSchema)),
    },
  },
}
export const SenderNotFoundResponse = {
  description: 'Unknown sender',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SenderNotFoundErrorSchema)) },
  },
}
export const ServerErrorResponse = {
  description: 'An unexpected internal server error occurred.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServerErrorSchema)) },
  },
}
export const SubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(SubaccountNotFoundErrorSchema)),
    },
  },
}
export const TagInvalidNameResponse = {
  description: 'Invalid tag name',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagInvalidNameErrorSchema)) },
  },
}
export const TemplateInvalidDataResponse = {
  description: 'Invalid template data',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(TemplateInvalidDataErrorSchema)),
    },
  },
}
export const TemplateNotFoundResponse = {
  description: 'Template not found',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(TemplateNotFoundErrorSchema)),
    },
  },
}
export const UrlCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified tracking domain — please login to confirm deletion',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(UrlCannotDeleteVerifiedErrorSchema)),
    },
  },
}
export const UrlInvalidDomainResponse = {
  description: 'Invalid tracking domain',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(UrlInvalidDomainErrorSchema)),
    },
  },
}
export const UrlNotFoundResponse = {
  description: 'Unknown tracking domain',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(UrlNotFoundErrorSchema)) },
  },
}
export const ValidationErrorResponse = {
  description: 'One or more request parameters failed validation.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)) },
  },
}
export const WebhookNotFoundResponse = {
  description: 'Unknown webhook',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookNotFoundErrorSchema)) },
  },
}
