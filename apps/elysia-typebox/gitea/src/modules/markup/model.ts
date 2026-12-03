import { t, type UnwrapSchema } from 'elysia'

export const MarkupModel = { renderMarkupResponse200: t.String() } as const

export type MarkupModel = { [k in keyof typeof MarkupModel]: UnwrapSchema<(typeof MarkupModel)[k]> }
