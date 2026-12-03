import { t, type UnwrapSchema } from 'elysia'

export const SvgconvertModel = {
  svgconvertBody: t.Form({ file: t.Optional(t.File()) }, { title: 'File to Convert' }),
  svgconvertResponse200: t.Object(
    { blob_name: t.Optional(t.String()), blob_url: t.Optional(t.String()) },
    { title: 'File Url' },
  ),
} as const

export type SvgconvertModel = {
  [k in keyof typeof SvgconvertModel]: UnwrapSchema<(typeof SvgconvertModel)[k]>
}
