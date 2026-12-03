import { t, type UnwrapSchema } from 'elysia'

export const NamesModel = { getNamesResponse200: t.Array(t.String()) } as const

export type NamesModel = { [k in keyof typeof NamesModel]: UnwrapSchema<(typeof NamesModel)[k]> }
