import { t, type UnwrapSchema } from 'elysia'

export const BlockModel = {
  getBlockByIdParams: t.Object({ id: t.String() }),
  optionsBlockByIdParams: t.Object({ id: t.String() }),
  getBlockByIdTransactionParams: t.Object({ id: t.String() }),
  optionsBlockByIdTransactionParams: t.Object({ id: t.String() }),
  getBlockByIdTransactionByIndexParams: t.Object({ index: t.String(), id: t.String() }),
  optionsBlockByIdTransactionByIndexParams: t.Object({ id: t.String(), index: t.String() }),
} as const

export type BlockModel = { [k in keyof typeof BlockModel]: UnwrapSchema<(typeof BlockModel)[k]> }
