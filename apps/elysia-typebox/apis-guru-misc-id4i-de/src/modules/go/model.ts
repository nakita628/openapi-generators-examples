import { t, type UnwrapSchema } from 'elysia'

export const GoModel = { goParams: t.Object({ guid: t.String() }) } as const

export type GoModel = { [k in keyof typeof GoModel]: UnwrapSchema<(typeof GoModel)[k]> }
