import { t } from 'elysia'

export const SyncIdParamsSchema = t.String({
  format: 'uuid',
  example: '6fb40d5e-b13e-11ed-afa1-0242ac120002',
})

export const TransactionIdParamsSchema = t.String({
  format: 'uuid',
  example: '336694d8-2dca-4cb5-a28d-3ccb83e55eee',
})
