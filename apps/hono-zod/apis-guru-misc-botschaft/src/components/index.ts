import * as z from 'zod'

export const ConfigSchema = z.object({ providers: z.object({}), topics: z.array(z.any()) })

export type Config = z.infer<typeof ConfigSchema>

export const DiscordMessageRequestSchema = z.object({
  base64_message: z.string().exactOptional(),
  channel: z.string(),
  message: z.string().exactOptional(),
})

export type DiscordMessageRequest = z.infer<typeof DiscordMessageRequestSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const SlackMessageRequestSchema = z.object({
  base64_message: z.string().exactOptional(),
  channel: z.string(),
  message: z.string().exactOptional(),
})

export type SlackMessageRequest = z.infer<typeof SlackMessageRequestSchema>

export const SnsMessageRequestSchema = z.object({
  base64_message: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type SnsMessageRequest = z.infer<typeof SnsMessageRequestSchema>

export const TwilioMessageRequestSchema = z.object({
  base64_message: z.string().exactOptional(),
  message: z.string().exactOptional(),
  to: z.string(),
})

export type TwilioMessageRequest = z.infer<typeof TwilioMessageRequestSchema>
