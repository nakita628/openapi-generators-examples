import { t, type UnwrapSchema } from 'elysia'

export const UrldecodeModel = {
  UrlDecodeBody: t.Object(
    { source: t.String({ description: 'Encoded string variable or text value' }) },
    { example: { source: 'The%20brown%20cow' } },
  ),
} as const

export type UrldecodeModel = {
  [k in keyof typeof UrldecodeModel]: UnwrapSchema<(typeof UrldecodeModel)[k]>
}
