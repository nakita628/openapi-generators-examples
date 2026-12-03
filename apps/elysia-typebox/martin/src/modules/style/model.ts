import { t, type UnwrapSchema } from 'elysia'

export const StyleModel = { get_style_jsonParams: t.Object({ style_id: t.String() }) } as const

export type StyleModel = { [k in keyof typeof StyleModel]: UnwrapSchema<(typeof StyleModel)[k]> }
