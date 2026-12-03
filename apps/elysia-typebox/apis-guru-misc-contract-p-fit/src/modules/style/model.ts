import { t, type UnwrapSchema } from 'elysia'

export const StyleModel = {
  post_style_sheet_resourceBody: t.Form({ file: t.File({ description: 'File to handle' }) }),
  post_style_logo_resourceBody: t.Form({ file: t.File({ description: 'File to handle' }) }),
} as const

export type StyleModel = { [k in keyof typeof StyleModel]: UnwrapSchema<(typeof StyleModel)[k]> }
