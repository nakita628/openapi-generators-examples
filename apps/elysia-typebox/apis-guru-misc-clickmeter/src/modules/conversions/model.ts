import { t, type UnwrapSchema } from 'elysia'

export const ConversionsModel = {
  Conversions_GetQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    status: t.Optional(t.UnionEnum(['deleted', 'active'], { default: undefined })),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  Conversions_GetStatisticsAllListQuery: t.Object({
    timeFrame: t.UnionEnum(
      [
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ],
      { default: undefined },
    ),
    fromDay: t.Optional(t.String()),
    toDay: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['deleted', 'active'], { default: undefined })),
    groupBy: t.Optional(t.UnionEnum(['week', 'month'], { default: undefined })),
  }),
  Conversions_CountQuery: t.Object({
    status: t.Optional(t.UnionEnum(['deleted', 'active'], { default: undefined })),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  getConversionsByConversionIdParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_PostParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_DeleteParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetStatisticsSingleParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetStatisticsSingleQuery: t.Object({
    timeFrame: t.UnionEnum(
      [
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ],
      { default: undefined },
    ),
    fromDay: t.Optional(t.String()),
    toDay: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    favourite: t.Optional(t.Boolean()),
    hourly: t.Optional(t.Boolean()),
  }),
  Conversions_GetStatisticsListParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetStatisticsListQuery: t.Object({
    timeFrame: t.UnionEnum(
      [
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ],
      { default: undefined },
    ),
    fromDay: t.Optional(t.String()),
    toDay: t.Optional(t.String()),
    groupBy: t.Optional(t.UnionEnum(['week', 'month'], { default: undefined })),
  }),
  Conversions_GetDatapointsParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetDatapointsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.UnionEnum(['tp', 'tl'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    tags: t.Optional(t.String()),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  putConversionsByConversionIdDatapointsBatchPatchParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetDatapointsCountParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetDatapointsCountQuery: t.Object({
    type: t.Optional(t.String()),
    status: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    textSearch: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  Conversions_PatchParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetHitsParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Conversions_GetHitsQuery: t.Object({
    timeframe: t.UnionEnum(
      [
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ],
      { default: undefined },
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.String()),
    fromDay: t.Optional(t.String()),
    toDay: t.Optional(t.String()),
    filter: t.Optional(
      t.UnionEnum(['spiders', 'uniques', 'nonuniques', 'conversions'], { default: undefined }),
    ),
  }),
  Conversions_PatchNotesParams: t.Object({
    conversionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ConversionsModel = {
  [k in keyof typeof ConversionsModel]: UnwrapSchema<(typeof ConversionsModel)[k]>
}
