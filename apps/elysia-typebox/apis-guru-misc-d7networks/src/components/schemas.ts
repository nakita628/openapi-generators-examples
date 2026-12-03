import { t } from 'elysia'

export const MessageSchema = t.Object(
  {
    content: t.String(),
    from: t.String(),
    to: t.Array(t.String(), { description: 'Destination Number' }),
  },
  {
    example: {
      content: 'Same content goes to three numbers',
      from: 'SignSMS',
      to: ['971562316353', '971562316354', '971562316355'],
    },
    title: 'Message',
    description: '',
  },
)

export const BulkSMSRequestSchema = t.Object(
  { messages: t.Array(MessageSchema, { description: 'Sendbatch message body' }) },
  {
    example: {
      messages: [
        {
          content: 'Same content goes to three numbers',
          from: 'SignSMS',
          to: ['971562316353', '971562316354', '971562316355'],
        },
      ],
    },
    title: 'BulkSMSRequest',
    description: 'Bulk SMS Request',
  },
)

export const SendSMSRequestSchema = t.Object(
  {
    content: t.String({ description: 'Message Content' }),
    from: t.String({ description: 'Sender ID / Number' }),
    to: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Destination Mobile Number',
    }),
  },
  {
    example: { content: 'Send single SMS Testing', from: 'SignSMS', to: 971562316353 },
    title: 'SendSMSRequest',
    description: 'Send SMS Request',
  },
)
