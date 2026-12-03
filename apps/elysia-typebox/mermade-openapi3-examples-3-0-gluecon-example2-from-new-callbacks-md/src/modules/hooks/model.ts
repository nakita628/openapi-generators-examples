import { t, type UnwrapSchema } from 'elysia'

export const HooksModel = { cancelHookCallbackParams: t.Object({ id: t.String() }) } as const

export type HooksModel = { [k in keyof typeof HooksModel]: UnwrapSchema<(typeof HooksModel)[k]> }
