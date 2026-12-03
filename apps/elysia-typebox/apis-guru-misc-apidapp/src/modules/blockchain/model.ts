import { t, type UnwrapSchema } from 'elysia'

export const BlockchainModel = {
  getBlockchainByIdParams: t.Object({ id: t.String() }),
  optionsBlockchainByIdParams: t.Object({ id: t.String() }),
} as const

export type BlockchainModel = {
  [k in keyof typeof BlockchainModel]: UnwrapSchema<(typeof BlockchainModel)[k]>
}
