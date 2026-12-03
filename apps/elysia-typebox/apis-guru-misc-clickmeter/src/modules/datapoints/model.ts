import { t, type UnwrapSchema } from 'elysia'

export const DatapointsModel = {
  DataPoints_GetQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    type: t.Optional(t.UnionEnum(['tp', 'tl'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    tags: t.Optional(t.String()),
    textSearch: t.Optional(t.String()),
    onlyFavorites: t.Optional(t.Boolean()),
    sortBy: t.Optional(t.String()),
    sortDirection: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  DataPoints_GetStatisticsAggregatedSingleQuery: t.Object({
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
    type: t.Optional(t.UnionEnum(['tp', 'tl'], { default: undefined })),
    fromDay: t.Optional(t.String()),
    toDay: t.Optional(t.String()),
    hourly: t.Optional(t.Boolean()),
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    tag: t.Optional(t.String()),
    favourite: t.Optional(t.Boolean()),
  }),
  DataPoints_GetStatisticsAllListQuery: t.Object({
    type: t.UnionEnum(['tp', 'tl'], { default: undefined }),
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
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    tag: t.Optional(t.String()),
    favourite: t.Optional(t.Boolean()),
    groupBy: t.Optional(t.UnionEnum(['week', 'month'], { default: undefined })),
  }),
  DataPoints_CountQuery: t.Object({
    type: t.Optional(t.UnionEnum(['tp', 'tl'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['deleted', 'active', 'paused', 'spam'], { default: undefined }),
    ),
    tags: t.Optional(t.String()),
    textSearch: t.Optional(t.String()),
    onlyFavorites: t.Optional(t.Boolean()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  getDatapointsByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DataPoints_PostParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DataPoints_DeleteParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DataPoints_GetStatisticsSingleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DataPoints_GetStatisticsSingleQuery: t.Object({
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
    hourly: t.Optional(t.Boolean()),
  }),
  DataPoints_GetStatisticsListParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DataPoints_GetStatisticsListQuery: t.Object({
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
  DataPoints_PatchFavouriteParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DataPoints_GetHitsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DataPoints_GetHitsQuery: t.Object({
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
  DataPoints_PatchNotesParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type DatapointsModel = {
  [k in keyof typeof DatapointsModel]: UnwrapSchema<(typeof DatapointsModel)[k]>
}
