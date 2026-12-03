import { t, type UnwrapSchema } from 'elysia'

export const MeshModel = { meshQuery: t.Object({ network: t.String(), name: t.String() }) } as const

export type MeshModel = { [k in keyof typeof MeshModel]: UnwrapSchema<(typeof MeshModel)[k]> }
