import { t, type UnwrapSchema } from 'elysia'

export const AtomicModel = { tablebaseAtomicQuery: t.Object({ fen: t.String() }) } as const

export type AtomicModel = { [k in keyof typeof AtomicModel]: UnwrapSchema<(typeof AtomicModel)[k]> }
