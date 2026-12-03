import { t, type UnwrapSchema } from 'elysia'
import { CompanySyncStatusSchema, TransactionMetadataSchema } from '../../components/schemas'

export const CompaniesModel = {
  intiateSyncParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listSyncsResponse200: t.Array(CompanySyncStatusSchema),
  getSyncByIdParams: t.Object({
    syncId: t.String({ format: 'uuid', example: '6fb40d5e-b13e-11ed-afa1-0242ac120002' }),
  }),
  listSyncTransactionsParams: t.Object({
    syncId: t.String({ format: 'uuid', example: '6fb40d5e-b13e-11ed-afa1-0242ac120002' }),
  }),
  listSyncTransactionsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
  }),
  getSyncTransactionParams: t.Object({
    syncId: t.String({ format: 'uuid', example: '6fb40d5e-b13e-11ed-afa1-0242ac120002' }),
    transactionId: t.String({ format: 'uuid', example: '336694d8-2dca-4cb5-a28d-3ccb83e55eee' }),
  }),
  getSyncTransactionResponse200: t.Array(TransactionMetadataSchema),
  uploadAttachmentParams: t.Object({
    transactionId: t.String({ format: 'uuid', example: '336694d8-2dca-4cb5-a28d-3ccb83e55eee' }),
    syncId: t.String({ format: 'uuid', example: '6fb40d5e-b13e-11ed-afa1-0242ac120002' }),
  }),
  uploadAttachmentBody: t.File(),
} as const

export type CompaniesModel = {
  [k in keyof typeof CompaniesModel]: UnwrapSchema<(typeof CompaniesModel)[k]>
}
