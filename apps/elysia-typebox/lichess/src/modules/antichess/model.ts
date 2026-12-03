import { t, type UnwrapSchema } from 'elysia'

export const AntichessModel = { antichessAtomicQuery: t.Object({ fen: t.String() }) } as const

export type AntichessModel = {
  [k in keyof typeof AntichessModel]: UnwrapSchema<(typeof AntichessModel)[k]>
}
