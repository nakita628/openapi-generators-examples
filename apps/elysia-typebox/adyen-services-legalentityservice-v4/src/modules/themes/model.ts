import { t, type UnwrapSchema } from 'elysia'

export const ThemesModel = { getThemesIdParams: t.Object({ id: t.String() }) } as const

export type ThemesModel = { [k in keyof typeof ThemesModel]: UnwrapSchema<(typeof ThemesModel)[k]> }
