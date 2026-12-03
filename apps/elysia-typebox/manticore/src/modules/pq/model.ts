import { t, type UnwrapSchema } from 'elysia'

export const PqModel = { percolateParams: t.Object({ table: t.String() }) } as const

export type PqModel = { [k in keyof typeof PqModel]: UnwrapSchema<(typeof PqModel)[k]> }
