import { t, type UnwrapSchema } from 'elysia'

export const StylesModel = {
  GetStylesPathParams: t.Object({ path: t.String() }),
  DeleteStylesPathParams: t.Object({ path: t.String() }),
  PatchStylesPathParams: t.Object({ path: t.String() }),
  PatchStylesPathBody: t.Form({ file: t.File({ description: 'Logo for custom branding.' }) }),
} as const

export type StylesModel = { [k in keyof typeof StylesModel]: UnwrapSchema<(typeof StylesModel)[k]> }
