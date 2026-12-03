import { t, type UnwrapSchema } from 'elysia'
import {
  AppProfileResourceSchema,
  ApplicationResourceSchema,
  BackupResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  DownloadClientResourceSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  IndexerCategorySchema,
  IndexerProxyResourceSchema,
  IndexerResourceSchema,
  IndexerStatusResourceSchema,
  LocalizationOptionSchema,
  LogFileResourceSchema,
  NotificationResourceSchema,
  ReleaseResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UpdateResourceSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiV1ApplicationsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ApplicationsByIdParams: t.Object({ id: t.String() }),
  putApiV1ApplicationsByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1ApplicationsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ApplicationsResponse200: t.Array(ApplicationResourceSchema),
  postApiV1ApplicationsQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1ApplicationsSchemaResponse200: t.Array(ApplicationResourceSchema),
  postApiV1ApplicationsTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV1ApplicationsActionByNameParams: t.Object({ name: t.String() }),
  getApiV1AppprofileResponse200: t.Array(AppProfileResourceSchema),
  getApiV1AppprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1AppprofileByIdResponse404: t.Record(t.String(), t.String()),
  putApiV1AppprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV1AppprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1SystemBackupResponse200: t.Array(BackupResourceSchema),
  deleteApiV1SystemBackupByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV1SystemBackupRestoreByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CommandByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV1CommandByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CommandResponse200: t.Array(CommandResourceSchema),
  getApiV1CustomfilterByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1CustomfilterByIdParams: t.Object({ id: t.String() }),
  deleteApiV1CustomfilterByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CustomfilterResponse200: t.Array(CustomFilterResourceSchema),
  getApiV1ConfigDevelopmentByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigDevelopmentByIdParams: t.Object({ id: t.String() }),
  getApiV1DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1DownloadclientByIdParams: t.Object({ id: t.String() }),
  putApiV1DownloadclientByIdQuery: t.Object({
    forceSave: t.Optional(t.Boolean({ default: false })),
  }),
  deleteApiV1DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1DownloadclientResponse200: t.Array(DownloadClientResourceSchema),
  postApiV1DownloadclientQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1DownloadclientSchemaResponse200: t.Array(DownloadClientResourceSchema),
  postApiV1DownloadclientTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV1DownloadclientActionByNameParams: t.Object({ name: t.String() }),
  getApiV1ConfigDownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigDownloadclientByIdParams: t.Object({ id: t.String() }),
  getApiV1FilesystemQuery: t.Object({
    path: t.Optional(t.String()),
    includeFiles: t.Optional(t.Boolean({ default: false })),
    allowFoldersWithoutTrailingSlashes: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1FilesystemTypeQuery: t.Object({ path: t.Optional(t.String()) }),
  getApiV1HealthResponse200: t.Array(HealthResourceSchema),
  getApiV1HistoryQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    eventType: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    successful: t.Optional(t.Boolean()),
    downloadId: t.Optional(t.String()),
    indexerIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV1HistorySinceQuery: t.Object({
    date: t.Optional(t.Date()),
    eventType: t.Optional(
      t.UnionEnum(
        ['unknown', 'releaseGrabbed', 'indexerQuery', 'indexerRss', 'indexerAuth', 'indexerInfo'],
        { default: undefined },
      ),
    ),
  }),
  getApiV1HistorySinceResponse200: t.Array(HistoryResourceSchema),
  getApiV1HistoryIndexerQuery: t.Object({
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    eventType: t.Optional(
      t.UnionEnum(
        ['unknown', 'releaseGrabbed', 'indexerQuery', 'indexerRss', 'indexerAuth', 'indexerInfo'],
        { default: undefined },
      ),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1HistoryIndexerResponse200: t.Array(HistoryResourceSchema),
  getApiV1ConfigHostByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigHostByIdParams: t.Object({ id: t.String() }),
  getApiV1IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1IndexerByIdParams: t.Object({ id: t.String() }),
  putApiV1IndexerByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1IndexerResponse200: t.Array(IndexerResourceSchema),
  postApiV1IndexerQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1IndexerSchemaResponse200: t.Array(IndexerResourceSchema),
  postApiV1IndexerTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV1IndexerActionByNameParams: t.Object({ name: t.String() }),
  getApiV1IndexerCategoriesResponse200: t.Array(IndexerCategorySchema),
  getApiV1IndexerproxyByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1IndexerproxyByIdParams: t.Object({ id: t.String() }),
  putApiV1IndexerproxyByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1IndexerproxyByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1IndexerproxyResponse200: t.Array(IndexerProxyResourceSchema),
  postApiV1IndexerproxyQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1IndexerproxySchemaResponse200: t.Array(IndexerProxyResourceSchema),
  postApiV1IndexerproxyTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV1IndexerproxyActionByNameParams: t.Object({ name: t.String() }),
  getApiV1IndexerstatsQuery: t.Object({
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    indexers: t.Optional(t.String()),
    protocols: t.Optional(t.String()),
    tags: t.Optional(t.String()),
  }),
  getApiV1IndexerstatusResponse200: t.Array(IndexerStatusResourceSchema),
  getApiV1LocalizationOptionsResponse200: t.Array(LocalizationOptionSchema),
  getApiV1LogQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    level: t.Optional(t.String()),
  }),
  getApiV1LogFileResponse200: t.Array(LogFileResourceSchema),
  getApiV1LogFileByFilenameParams: t.Object({
    filename: t.String({ pattern: '[-.a-zA-Z0-9]+?\\.txt' }),
  }),
  getApiV1IndexerByIdNewznabParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1IndexerByIdNewznabQuery: t.Object({
    t: t.Optional(t.String()),
    q: t.Optional(t.String()),
    cat: t.Optional(t.String()),
    imdbid: t.Optional(t.String()),
    tmdbid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    extended: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvmazeid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    traktid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvdbid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    doubanid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    season: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ep: t.Optional(t.String()),
    album: t.Optional(t.String()),
    artist: t.Optional(t.String()),
    label: t.Optional(t.String()),
    track: t.Optional(t.String()),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    genre: t.Optional(t.String()),
    author: t.Optional(t.String()),
    title: t.Optional(t.String()),
    publisher: t.Optional(t.String()),
    configured: t.Optional(t.String()),
    source: t.Optional(t.String()),
    host: t.Optional(t.String()),
    server: t.Optional(t.String()),
  }),
  getByPathApiParams: t.Object({
    path: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getByPathApiQuery: t.Object({
    t: t.Optional(t.String()),
    q: t.Optional(t.String()),
    cat: t.Optional(t.String()),
    imdbid: t.Optional(t.String()),
    tmdbid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    extended: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvmazeid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    traktid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvdbid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    doubanid: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    season: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ep: t.Optional(t.String()),
    album: t.Optional(t.String()),
    artist: t.Optional(t.String()),
    label: t.Optional(t.String()),
    track: t.Optional(t.String()),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    genre: t.Optional(t.String()),
    author: t.Optional(t.String()),
    title: t.Optional(t.String()),
    publisher: t.Optional(t.String()),
    configured: t.Optional(t.String()),
    source: t.Optional(t.String()),
    host: t.Optional(t.String()),
    server: t.Optional(t.String()),
  }),
  getApiV1IndexerByIdDownloadParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1IndexerByIdDownloadQuery: t.Object({
    link: t.Optional(t.String()),
    file: t.Optional(t.String()),
  }),
  getApiV1NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1NotificationByIdParams: t.Object({ id: t.String() }),
  putApiV1NotificationByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1NotificationResponse200: t.Array(NotificationResourceSchema),
  postApiV1NotificationQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1NotificationSchemaResponse200: t.Array(NotificationResourceSchema),
  postApiV1NotificationTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV1NotificationActionByNameParams: t.Object({ name: t.String() }),
  getApiV1SearchQuery: t.Object({
    query: t.Optional(t.String()),
    type: t.Optional(t.String()),
    indexerIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    categories: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1SearchResponse200: t.Array(ReleaseResourceSchema),
  postApiV1SearchBulkBody: t.Array(ReleaseResourceSchema),
  getApiV1TagByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1TagByIdParams: t.Object({ id: t.String() }),
  deleteApiV1TagByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1TagResponse200: t.Array(TagResourceSchema),
  getApiV1TagDetailByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1TagDetailResponse200: t.Array(TagDetailsResourceSchema),
  getApiV1SystemTaskResponse200: t.Array(TaskResourceSchema),
  getApiV1SystemTaskByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ConfigUiByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigUiByIdParams: t.Object({ id: t.String() }),
  getApiV1UpdateResponse200: t.Array(UpdateResourceSchema),
  getApiV1LogFileUpdateResponse200: t.Array(LogFileResourceSchema),
  getApiV1LogFileUpdateByFilenameParams: t.Object({
    filename: t.String({ pattern: '[-.a-zA-Z0-9]+?\\.txt' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
