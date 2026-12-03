import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const MessageSchema = Schema.Struct({
  content: Schema.String,
  from: Schema.String,
  to: Schema.Array(Schema.String).annotate({ description: 'Destination Number' }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      content: 'Same content goes to three numbers',
      from: 'SignSMS',
      to: ['971562316353', '971562316354', '971562316355'],
    },
  ],
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const BulkSMSRequestSchema = Schema.Struct({
  messages: Schema.Array(MessageSchema).annotate({ description: 'Sendbatch message body' }),
}).annotate({
  description: 'Bulk SMS Request',
  jsonSchemaExamples: [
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

export type BulkSMSRequest = Schema.Schema.Type<typeof BulkSMSRequestSchema>

export const SendSMSRequestSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'Message Content' }),
  from: Schema.String.annotate({ description: 'Sender ID / Number' }),
  to: Schema.Union([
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
    .annotate({ description: 'Destination Mobile Number' }),
}).annotate({
  description: 'Send SMS Request',
  jsonSchemaExamples: [{ content: 'Send single SMS Testing', from: 'SignSMS', to: 971562316353 }],
})

export type SendSMSRequest = Schema.Schema.Type<typeof SendSMSRequestSchema>

export const AuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getBalanceHandler = defineHandler({})

export const postSendHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'content-type': Schema.String, accept: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SendSMSRequestSchema),
})

export const postSendbatchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'content-type': Schema.String, accept: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BulkSMSRequestSchema),
})
