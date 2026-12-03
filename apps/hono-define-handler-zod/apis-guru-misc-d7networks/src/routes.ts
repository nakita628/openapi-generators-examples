import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MessageSchema = z
  .object({
    content: z.string(),
    from: z.string(),
    to: z.array(z.string()).meta({ description: 'Destination Number' }),
  })
  .meta({
    description: '',
    examples: [
      {
        content: 'Same content goes to three numbers',
        from: 'SignSMS',
        to: ['971562316353', '971562316354', '971562316355'],
      },
    ],
  })

export type Message = z.infer<typeof MessageSchema>

export const BulkSMSRequestSchema = z
  .object({ messages: z.array(MessageSchema).meta({ description: 'Sendbatch message body' }) })
  .meta({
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
  })

export type BulkSMSRequest = z.infer<typeof BulkSMSRequestSchema>

export const SendSMSRequestSchema = z
  .object({
    content: z.string().meta({ description: 'Message Content' }),
    from: z.string().meta({ description: 'Sender ID / Number' }),
    to: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Destination Mobile Number' }),
  })
  .meta({
    description: 'Send SMS Request',
    examples: [{ content: 'Send single SMS Testing', from: 'SignSMS', to: 971562316353 }],
  })

export type SendSMSRequest = z.infer<typeof SendSMSRequestSchema>

export const AuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getBalanceHandler = defineHandler({})

export const postSendHandler = defineHandler({
  header: z.object({ 'content-type': z.string(), accept: z.string() }),
  json: SendSMSRequestSchema,
})

export const postSendbatchHandler = defineHandler({
  header: z.object({ 'content-type': z.string(), accept: z.string() }),
  json: BulkSMSRequestSchema,
})
