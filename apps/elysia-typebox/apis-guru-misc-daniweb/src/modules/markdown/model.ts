import { t, type UnwrapSchema } from 'elysia'

export const MarkdownModel = {
  postMarkdownBody: t.Form({
    text_emoticons: t.Optional(t.BooleanString({ default: false })),
    text_raw: t.String(),
  }),
} as const

export type MarkdownModel = {
  [k in keyof typeof MarkdownModel]: UnwrapSchema<(typeof MarkdownModel)[k]>
}
