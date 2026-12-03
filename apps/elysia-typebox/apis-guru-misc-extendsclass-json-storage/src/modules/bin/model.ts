import { t, type UnwrapSchema } from 'elysia'

export const BinModel = {
  getBinByIdParams: t.Object({ id: t.String() }),
  getBinByIdResponse200: t.Object({}),
  putBinByIdParams: t.Object({ id: t.String() }),
  deleteBinByIdParams: t.Object({ id: t.String() }),
  patchBinByIdParams: t.Object({ id: t.String() }),
} as const

export type BinModel = { [k in keyof typeof BinModel]: UnwrapSchema<(typeof BinModel)[k]> }
