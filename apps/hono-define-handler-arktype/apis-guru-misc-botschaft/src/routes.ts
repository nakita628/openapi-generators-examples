import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConfigSchema = type({ providers: type({}), topics: 'unknown[]' })

export type Config = typeof ConfigSchema.infer

export const DiscordMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
})

export type DiscordMessageRequest = typeof DiscordMessageRequestSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SlackMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
})

export type SlackMessageRequest = typeof SlackMessageRequestSchema.infer

export const SnsMessageRequestSchema = type({ 'base64_message?': 'string', 'message?': 'string' })

export type SnsMessageRequest = typeof SnsMessageRequestSchema.infer

export const TwilioMessageRequestSchema = type({
  'base64_message?': 'string',
  'message?': 'string',
  to: 'string',
})

export type TwilioMessageRequest = typeof TwilioMessageRequestSchema.infer

export const getConfigHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': ConfigSchema['~standard'] },
})

export const getDiscordHandler = defineHandler({
  query: {
    '~standard': type({ channel: 'string', 'message?': 'string', 'base64_message?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postDiscordHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  json: { '~standard': DiscordMessageRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getSlackHandler = defineHandler({
  query: {
    '~standard': type({ channel: 'string', 'message?': 'string', 'base64_message?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postSlackHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  json: { '~standard': SlackMessageRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getSnsHandler = defineHandler({
  query: { '~standard': type({ 'message?': 'string', 'base64_message?': 'string' })['~standard'] },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postSnsHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  json: { '~standard': SnsMessageRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getTopicTopicNameHandler = defineHandler({
  param: { '~standard': type({ topic_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'message?': 'string', 'base64_message?': 'string' })['~standard'] },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getTwilioHandler = defineHandler({
  query: {
    '~standard': type({ to: 'string', 'message?': 'string', 'base64_message?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postTwilioHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  json: { '~standard': TwilioMessageRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})
