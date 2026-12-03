import { Type, type Static } from 'typebox'

export const MessageSchema = Type.Object(
  {
    content: Type.String(),
    from: Type.String(),
    to: Type.Array(Type.String(), { description: 'Destination Number' }),
  },
  {
    ref: 'Message',
    description: '',
    examples: [
      {
        content: 'Same content goes to three numbers',
        from: 'SignSMS',
        to: ['971562316353', '971562316354', '971562316355'],
      },
    ],
  },
)

export type Message = Static<typeof MessageSchema>

export const BulkSMSRequestSchema = Type.Object(
  { messages: Type.Array(MessageSchema, { description: 'Sendbatch message body' }) },
  {
    ref: 'BulkSMSRequest',
    description: 'Bulk SMS Request',
    examples: [
      {
        messages: [
          {
            content: 'Same content goes to three numbers',
            from: 'SignSMS',
            to: ['971562316353', '971562316354', '971562316355'],
          },
        ],
      },
    ],
  },
)

export type BulkSMSRequest = Static<typeof BulkSMSRequestSchema>

export const SendSMSRequestSchema = Type.Object(
  {
    content: Type.String({ description: 'Message Content' }),
    from: Type.String({ description: 'Sender ID / Number' }),
    to: Type.Integer({ description: 'Destination Mobile Number' }),
  },
  {
    ref: 'SendSMSRequest',
    description: 'Send SMS Request',
    examples: [{ content: 'Send single SMS Testing', from: 'SignSMS', to: 971562316353 }],
  },
)

export type SendSMSRequest = Static<typeof SendSMSRequestSchema>

export const AuthSecurityScheme = { scheme: 'basic', type: 'http' }
