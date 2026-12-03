import { t, type UnwrapSchema } from 'elysia'

export const DecodestringModel = {
  DecodeStringBody: t.Object(
    { source: t.String({ description: 'Encoded string variable or text value' }) },
    { example: { source: 'VGhlIGJyb3duIGNvdw==' } },
  ),
} as const

export type DecodestringModel = {
  [k in keyof typeof DecodestringModel]: UnwrapSchema<(typeof DecodestringModel)[k]>
}
