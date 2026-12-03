import * as v from 'valibot'

export const MessageSchema = v.pipe(
  v.pipe(
    v.object({
      content: v.string(),
      from: v.string(),
      to: v.pipe(v.array(v.string()), v.description('Destination Number')),
    }),
    v.description(''),
    v.metadata({
      examples: [
        {
          content: 'Same content goes to three numbers',
          from: 'SignSMS',
          to: ['971562316353', '971562316354', '971562316355'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const BulkSMSRequestSchema = v.pipe(
  v.pipe(
    v.object({ messages: v.pipe(v.array(MessageSchema), v.description('Sendbatch message body')) }),
    v.description('Bulk SMS Request'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'BulkSMSRequest' }),
)

export type BulkSMSRequest = v.InferOutput<typeof BulkSMSRequestSchema>

export const SendSMSRequestSchema = v.pipe(
  v.pipe(
    v.object({
      content: v.pipe(v.string(), v.description('Message Content')),
      from: v.pipe(v.string(), v.description('Sender ID / Number')),
      to: v.pipe(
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
        v.description('Destination Mobile Number'),
      ),
    }),
    v.description('Send SMS Request'),
    v.metadata({
      examples: [{ content: 'Send single SMS Testing', from: 'SignSMS', to: 971562316353 }],
    }),
  ),
  v.metadata({ ref: 'SendSMSRequest' }),
)

export type SendSMSRequest = v.InferOutput<typeof SendSMSRequestSchema>

export const AuthSecurityScheme = { scheme: 'basic', type: 'http' }
