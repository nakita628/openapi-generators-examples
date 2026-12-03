import { t, type UnwrapSchema } from 'elysia'

export const InventoryModel = {
  postInventoryAmazonIpiHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryCaryyingCostHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryEoqHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryFillRateHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryFinancialImapctForecastAccuracyHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryInventoryTurnoverHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryLtdHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryMoqHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryOptimalServiceLevelHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryReorderPointHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventorySafetyStockHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryServiceLevelHeaders: t.Object({ token: t.Optional(t.String()) }),
  postInventoryTurnsHeaders: t.Object({ token: t.Optional(t.String()) }),
} as const

export type InventoryModel = {
  [k in keyof typeof InventoryModel]: UnwrapSchema<(typeof InventoryModel)[k]>
}
