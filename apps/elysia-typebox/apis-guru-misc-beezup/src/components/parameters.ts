import { t } from 'elysia'

export const AcceptEncodingRequiredParameterParamsSchema = t.Array(t.String())

export const AcceptLanguageParameterParamsSchema = t.Array(t.String())

export const AccountIdParamsSchema = t.String()

export const AccountIdParameterParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const BeezUPOrderIdParameterParamsSchema = t.String({ format: 'uuid' })

export const BeezUPOrderUUIDParamsSchema = t.String()

export const CatalogColumnIdParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const ChangeOrderTypeParameterParamsSchema = t.String()

export const ChannelCatalogIdParameterParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const ChannelIdParameterParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const CustomColumnIdParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const ExecutionIdParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const ExportFormatInQueryGeneralParameterParamsSchema = t.UnionEnum(['xlsx', 'csv'], {
  default: undefined,
})

export const GroupIdParameterParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const IfMatchParameterParamsSchema = t.String()

export const IfNoneMatchParameterParamsSchema = t.String()

export const MarketplaceTechnicalCodeParamsSchema = t.String()

export const MarketplaceTechnicalCodeParameterParamsSchema = t.String()

export const OptimisationActionNameGeneralParametersParamsSchema = t.UnionEnum(
  ['reenable', 'disable'],
  { default: undefined },
)

export const PageNumberQueryStrngParameterParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
})

export const PageSizeQueryStrngParameterParamsSchema = t.Integer({
  format: 'int32',
  minimum: 25,
  maximum: 100,
})

export const ProductIdParameterParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const ProductSampleIndexParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 99,
})

export const ReportFilterIdOnlyGeneralParametersParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const RuleIdOnlyGeneralParametersParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const StoreIdOnlyGeneralParametersParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const StoreIdsParameterParamsSchema = t.Array(t.String())

export const SubscriptionIdPathParameterParamsSchema = t.String()

export const TestModeInQueryParameterParamsSchema = t.Boolean({ default: 'false' })

export const UserNameInQueryParameterParamsSchema = t.String()
