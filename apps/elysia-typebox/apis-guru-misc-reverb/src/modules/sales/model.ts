import { t, type UnwrapSchema } from 'elysia'

export const SalesModel = {
  postSalesBySale_idListingsParams: t.Object({ sale_id: t.String() }),
  deleteSalesBySale_idListingsParams: t.Object({ sale_id: t.String() }),
  getSalesBySale_idParams: t.Object({ sale_id: t.String() }),
} as const

export type SalesModel = { [k in keyof typeof SalesModel]: UnwrapSchema<(typeof SalesModel)[k]> }
