import { t } from 'elysia'

export const IdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UUIdParamsSchema = t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' })

export const CollectionParamsSchema = t.String()

export const AggregateParamsSchema = t.Unknown()

export const AliasParamsSchema = t.Unknown()

export const BacklinkParamsSchema = t.Boolean({ default: true })

export const DeepParamsSchema = t.Unknown()

export const ExportParamsSchema = t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], {
  default: undefined,
})

export const FieldsParamsSchema = t.Array(t.String())

export const FilterParamsSchema = t.Unknown()

export const GroupByParamsSchema = t.Array(t.String())

export const LimitParamsSchema = t.Integer({ minimum: -1, maximum: 9007199254740991 })

export const MetaParamsSchema = t.Union([
  t.String(),
  t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
])

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const PageParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SearchParamsSchema = t.String()

export const SortParamsSchema = t.Array(t.String())

export const VersionParamsSchema = t.String()

export const VersionRawParamsSchema = t.Boolean({ default: false })
