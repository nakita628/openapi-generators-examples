import { t, type UnwrapSchema } from 'elysia'

export const AssetsModel = {
  getAssetsQuery: t.Object({
    status: t.UnionEnum(['DRAFT', 'REGISTERED', 'DISPOSED'], {
      example: 'DRAFT',
      description: 'See Asset Status Codes.',
      default: undefined,
    }),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'AssetType',
          'AssetName',
          'AssetNumber',
          'PurchaseDate',
          'PurchasePrice',
          'DisposalDate',
          'DisposalPrice',
        ],
        { example: 'AssetName', default: undefined },
      ),
    ),
    sortDirection: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'ASC', default: undefined })),
    filterBy: t.Optional(t.String({ example: 'Company Car' })),
  }),
  getAssetsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createAssetHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getAssetByIdParams: t.Object({
    id: t.String({ format: 'uuid', example: '00000000-0000-0000-0000-000000000000' }),
  }),
  getAssetByIdHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
