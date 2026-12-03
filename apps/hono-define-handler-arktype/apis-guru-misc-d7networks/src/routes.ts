import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MessageSchema = type({
  content: 'string',
  from: 'string',
  to: type('string[]').describe('Destination Number'),
}).describe('')

export type Message = typeof MessageSchema.infer

export const BulkSMSRequestSchema = type({
  messages: type(MessageSchema).array().describe('Sendbatch message body'),
}).describe('Bulk SMS Request')

export type BulkSMSRequest = typeof BulkSMSRequestSchema.infer

export const SendSMSRequestSchema = type({
  content: type('string').describe('Message Content'),
  from: type('string').describe('Sender ID / Number'),
  to: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Destination Mobile Number'),
}).describe('Send SMS Request')

export type SendSMSRequest = typeof SendSMSRequestSchema.infer

export const AuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getBalanceHandler = defineHandler({})

export const postSendHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SendSMSRequestSchema['~standard'] },
})

export const postSendbatchHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': BulkSMSRequestSchema['~standard'] },
})
