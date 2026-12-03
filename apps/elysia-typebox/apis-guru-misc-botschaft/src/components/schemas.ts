import { t } from 'elysia'

export const ConfigSchema = t.Object(
  {
    providers: t.Object({}, { title: 'Providers' }),
    topics: t.Array(t.Unknown(), { title: 'Topics' }),
  },
  { title: 'Config' },
)

export const DiscordMessageRequestSchema = t.Object(
  {
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
    channel: t.String({ title: 'Channel' }),
    message: t.Optional(t.String({ title: 'Message' })),
  },
  { title: 'DiscordMessageRequest' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const SlackMessageRequestSchema = t.Object(
  {
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
    channel: t.String({ title: 'Channel' }),
    message: t.Optional(t.String({ title: 'Message' })),
  },
  { title: 'SlackMessageRequest' },
)

export const SnsMessageRequestSchema = t.Object(
  {
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
    message: t.Optional(t.String({ title: 'Message' })),
  },
  { title: 'SnsMessageRequest' },
)

export const TwilioMessageRequestSchema = t.Object(
  {
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
    message: t.Optional(t.String({ title: 'Message' })),
    to: t.String({ title: 'To' }),
  },
  { title: 'TwilioMessageRequest' },
)
