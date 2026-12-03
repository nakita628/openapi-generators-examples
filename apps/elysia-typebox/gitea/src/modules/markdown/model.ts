import { t, type UnwrapSchema } from 'elysia'

export const MarkdownModel = {
  renderMarkdownResponse200: t.String(),
  renderMarkdownRawResponse200: t.String(),
} as const

export type MarkdownModel = {
  [k in keyof typeof MarkdownModel]: UnwrapSchema<(typeof MarkdownModel)[k]>
}
