import { t } from 'elysia'

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const BlockPageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const FromHeightParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ToHeightParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DetailsParamsSchema = t.UnionEnum(
  ['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'],
  { default: 'txids' },
)

export const TokensParamsSchema = t.UnionEnum(['nonzero', 'used', 'derived'], {
  default: 'nonzero',
})

export const FilterParamsSchema = t.Union([
  t.UnionEnum(['inputs', 'outputs'], { default: undefined }),
  t.Integer({ minimum: 0, maximum: 9007199254740991 }),
])

export const ContractFilterParamsSchema = t.String()

export const ProtocolsParamsSchema = t.Array(t.String({ example: 'erc4626' }))

export const SecondaryCurrencyParamsSchema = t.String({ example: 'usd' })

export const GapParamsSchema = t.Integer({ minimum: 0, maximum: 10000 })

export const ConfirmedNonceParamsSchema = t.Boolean()
