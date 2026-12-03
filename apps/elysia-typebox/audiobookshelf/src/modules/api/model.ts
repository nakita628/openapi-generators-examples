import { t, type UnwrapSchema } from 'elysia'
import {
  EreaderDeviceObjectSchema,
  NotificationEventSchema,
  NotificationSettingsSchema,
  PodcastSchema,
  PodcastEpisodeSchema,
  AppriseApiUrlSchema,
  AuthorSchema,
  AuthorAsinSchema,
  AuthorDescriptionSchema,
  AuthorExpandedSchema,
  AuthorImagePathSchema,
  AuthorMergedSchema,
  AuthorNameSchema,
  AuthorSearchNameSchema,
  AuthorUpdatedSchema,
  AutoDownloadEpisodesSchema,
  BodyTemplateSchema,
  CollapseSeriesSchema,
  EnabledSchema,
  EreaderNameSchema,
  FilterBySchema,
  FolderIdSchema,
  ImageFormatSchema,
  ImageHeightSchema,
  ImageRawSchema,
  ImageWidthSchema,
  LibrarySchema,
  LibraryDisplayOrderSchema,
  LibraryFoldersSchema,
  LibraryIconSchema,
  LibraryIdSchema,
  LibraryIdNullableSchema,
  LibraryIncludeSchema,
  LibraryItemBaseSchema,
  LibraryItemIdSchema,
  LibraryMediaTypeSchema,
  LibraryNameSchema,
  LibraryProviderSchema,
  LibrarySettingsSchema,
  LimitSchema,
  MaxFailedAttemptsSchema,
  MaxNotificationQueueSchema,
  MediaTypeSchema,
  MinifiedSchema,
  NotificationEventNameSchema,
  NotificationTypeSchema,
  PageSchema,
  RegionSchema,
  SeriesBooksSchema,
  SeriesDescriptionSchema,
  SeriesNameSchema,
  SortBySchema,
  SortDescSchema,
  TitleTemplateSchema,
  TotalSchema,
  UrlsSchema,
} from '../../components/schemas'

export const ApiModel = {
  getAuthorByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  getAuthorByIdQuery: t.Object({ include: t.Optional(t.String()) }),
  deleteAuthorByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  updateAuthorByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  updateAuthorByIdBody: t.Object({
    name: t.Optional(AuthorNameSchema),
    description: t.Optional(AuthorDescriptionSchema),
    imagePath: t.Optional(AuthorImagePathSchema),
    asin: t.Optional(AuthorAsinSchema),
  }),
  updateAuthorByIdResponse200: t.Union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]),
  getAuthorImageByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  getAuthorImageByIdQuery: t.Object({
    token: t.Optional(t.String()),
    ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAuthorImageByIdBody: t.Object({
    width: t.Optional(ImageWidthSchema),
    height: t.Optional(ImageHeightSchema),
    format: t.Optional(ImageFormatSchema),
    raw: t.Optional(ImageRawSchema),
  }),
  addAuthorImageByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  addAuthorImageByIdQuery: t.Object({
    token: t.Optional(t.String()),
    ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteAuthorImageByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  deleteAuthorImageByIdQuery: t.Object({
    token: t.Optional(t.String()),
    ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  updateAuthorImageByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  updateAuthorImageByIdQuery: t.Object({
    token: t.Optional(t.String()),
    ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  updateAuthorImageByIdBody: t.Object({
    width: t.Optional(ImageWidthSchema),
    height: t.Optional(ImageHeightSchema),
    format: t.Optional(ImageFormatSchema),
    raw: t.Optional(ImageRawSchema),
  }),
  matchAuthorByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the author.',
    }),
  }),
  matchAuthorByIdBody: t.Object({
    q: t.Optional(AuthorSearchNameSchema),
    asin: t.Optional(AuthorAsinSchema),
    region: t.Optional(RegionSchema),
  }),
  matchAuthorByIdResponse200: t.Union([AuthorSchema, AuthorUpdatedSchema]),
  updateEReaderDevicesBody: t.Object({
    ereaderDevices: t.Optional(t.Array(EreaderDeviceObjectSchema)),
  }),
  updateEReaderDevicesResponse200: t.Object({
    ereaderDevices: t.Optional(t.Array(EreaderDeviceObjectSchema)),
  }),
  sendEBookToDeviceBody: t.Object({
    libraryItemId: t.Optional(LibraryItemIdSchema),
    deviceName: t.Optional(EreaderNameSchema),
  }),
  getLibrariesResponse200: t.Object({ libraries: t.Optional(t.Array(LibrarySchema)) }),
  createLibraryBody: t.Object({
    name: LibraryNameSchema,
    folders: LibraryFoldersSchema,
    displayOrder: t.Optional(LibraryDisplayOrderSchema),
    icon: t.Optional(LibraryIconSchema),
    mediaType: t.Optional(LibraryMediaTypeSchema),
    provider: t.Optional(LibraryProviderSchema),
    settings: t.Optional(LibrarySettingsSchema),
  }),
  getLibraryByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
  }),
  getLibraryByIdQuery: t.Object({
    include: t.Optional(t.String()),
    minified: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 })),
  }),
  deleteLibraryByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
  }),
  updateLibraryByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
  }),
  updateLibraryByIdBody: t.Object({
    name: t.Optional(LibraryNameSchema),
    folders: t.Optional(LibraryFoldersSchema),
    displayOrder: t.Optional(LibraryDisplayOrderSchema),
    icon: t.Optional(LibraryIconSchema),
    mediaType: t.Optional(LibraryMediaTypeSchema),
    provider: t.Optional(LibraryProviderSchema),
    settings: t.Optional(LibrarySettingsSchema),
  }),
  getLibraryAuthorsParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
  }),
  getLibraryAuthorsResponse200: t.Object({ authors: t.Optional(t.Array(AuthorExpandedSchema)) }),
  getLibraryItemsParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
  }),
  getLibraryItemsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.String({ default: 'name' })),
    desc: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.String()),
    include: t.Optional(t.String()),
    minified: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 })),
    collapseSeries: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getLibraryItemsResponse200: t.Object({
    results: t.Optional(t.Array(LibraryItemBaseSchema)),
    total: t.Optional(TotalSchema),
    limit: t.Optional(LimitSchema),
    page: t.Optional(PageSchema),
    sortBy: t.Optional(SortBySchema),
    sortDesc: t.Optional(SortDescSchema),
    filterBy: t.Optional(FilterBySchema),
    mediaType: t.Optional(MediaTypeSchema),
    minified: t.Optional(MinifiedSchema),
    collapseSeries: t.Optional(CollapseSeriesSchema),
    include: t.Optional(LibraryIncludeSchema),
  }),
  deleteLibraryIssuesParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
  }),
  deleteLibraryIssuesResponse200: t.String({ example: 'Issues deleted.' }),
  getLibrarySeriesParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
  }),
  getLibrarySeriesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(
      t.UnionEnum(
        ['name', 'numBooks', 'totalDuration', 'addedAt', 'lastBookAdded', 'lastBookUpdated'],
        { default: 'name' },
      ),
    ),
    desc: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.String()),
    include: t.Optional(t.String()),
    minified: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 })),
  }),
  getLibrarySeriesResponse200: t.Object({
    results: t.Optional(t.Array(SeriesBooksSchema)),
    total: t.Optional(TotalSchema),
    limit: t.Optional(LimitSchema),
    page: t.Optional(PageSchema),
    sortBy: t.Optional(SortBySchema),
    sortDesc: t.Optional(SortDescSchema),
    filterBy: t.Optional(FilterBySchema),
    minified: t.Optional(MinifiedSchema),
    include: t.Optional(LibraryIncludeSchema),
  }),
  getLibrarySeriesByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the library.',
    }),
    seriesId: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the series.',
    }),
  }),
  getLibrarySeriesByIdQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(
      t.UnionEnum(
        ['name', 'numBooks', 'totalDuration', 'addedAt', 'lastBookAdded', 'lastBookUpdated'],
        { default: 'name' },
      ),
    ),
    desc: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.String()),
    minified: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 })),
    include: t.Optional(t.String()),
  }),
  getNotificationsResponse200: t.Object({
    data: t.Optional(t.Object({ events: t.Optional(t.Array(NotificationEventSchema)) })),
    settings: t.Optional(NotificationSettingsSchema),
  }),
  createNotificationBody: t.Object({
    libraryId: t.Optional(LibraryIdNullableSchema),
    eventName: NotificationEventNameSchema,
    urls: UrlsSchema,
    titleTemplate: TitleTemplateSchema,
    bodyTemplate: BodyTemplateSchema,
    enabled: t.Optional(EnabledSchema),
    type: t.Optional(NotificationTypeSchema),
  }),
  createNotificationResponse200: t.Object({ settings: t.Optional(NotificationSettingsSchema) }),
  configureNotificationSettingsBody: t.Object({
    appriseApiUrl: t.Optional(AppriseApiUrlSchema),
    maxFailedAttempts: t.Optional(MaxFailedAttemptsSchema),
    maxNotificationQueue: t.Optional(MaxNotificationQueueSchema),
  }),
  getNotificationEventDataResponse200: t.Object({
    events: t.Optional(t.Array(NotificationEventSchema)),
  }),
  sendDefaultTestNotificationQuery: t.Object({
    fail: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteNotificationParams: t.Object({
    id: t.String({ example: 'notification-settings', description: 'The ID of the notification.' }),
  }),
  deleteNotificationResponse200: t.Object({ settings: t.Optional(NotificationSettingsSchema) }),
  updateNotificationParams: t.Object({
    id: t.String({ example: 'notification-settings', description: 'The ID of the notification.' }),
  }),
  updateNotificationBody: t.Object({
    libraryId: t.Optional(LibraryIdSchema),
    eventName: t.Optional(NotificationEventNameSchema),
    urls: t.Optional(UrlsSchema),
    titleTemplate: t.Optional(TitleTemplateSchema),
    bodyTemplate: t.Optional(BodyTemplateSchema),
    enabled: t.Optional(EnabledSchema),
    type: t.Optional(NotificationTypeSchema),
  }),
  updateNotificationResponse200: t.Object({ settings: t.Optional(NotificationSettingsSchema) }),
  sendTestNotificationParams: t.Object({
    id: t.String({ example: 'notification-settings', description: 'The ID of the notification.' }),
  }),
  getPodcastFeedBody: t.Object({
    rssFeed: t.Optional(t.String({ description: 'The RSS feed URL of the podcast' })),
  }),
  getPodcastFeedResponse200: t.Object({ podcast: t.Optional(PodcastSchema) }),
  getFeedsFromOPMLTextBody: t.Object({ opmlText: t.Optional(t.String()) }),
  getFeedsFromOPMLTextResponse200: t.Object({
    feeds: t.Optional(
      t.Array(t.Object({ title: t.Optional(t.String()), feedUrl: t.Optional(t.String()) })),
    ),
  }),
  bulkCreatePodcastsFromOpmlFeedUrlsBody: t.Object({
    feeds: t.Optional(t.Array(t.String())),
    libraryId: t.Optional(LibraryIdSchema),
    folderId: t.Optional(FolderIdSchema),
    autoDownloadEpisodes: t.Optional(AutoDownloadEpisodesSchema),
  }),
  checkNewEpisodesParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  checkNewEpisodesQuery: t.Object({ limit: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  checkNewEpisodesResponse200: t.Object({ episodes: t.Optional(t.Array(PodcastEpisodeSchema)) }),
  clearEpisodeDownloadQueueParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  getEpisodeDownloadsParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  getEpisodeDownloadsResponse200: t.Object({
    downloads: t.Optional(t.Array(PodcastEpisodeSchema)),
  }),
  findEpisodeParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  findEpisodeQuery: t.Object({ title: t.String() }),
  findEpisodeResponse200: t.Object({ episodes: t.Optional(t.Array(PodcastEpisodeSchema)) }),
  downloadEpisodesParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  downloadEpisodesBody: t.Array(t.String()),
  quickMatchEpisodesParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  quickMatchEpisodesQuery: t.Object({ override: t.Optional(t.String()) }),
  quickMatchEpisodesResponse200: t.Object({
    numEpisodesUpdated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getEpisodeParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
    episodeId: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  removeEpisodeParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
    episodeId: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  removeEpisodeQuery: t.Object({ hard: t.Optional(t.String()) }),
  updateEpisodeParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
    episodeId: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    }),
  }),
  updateEpisodeBody: t.Object({}),
  getSeriesParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the series.',
    }),
  }),
  getSeriesBody: t.Object({
    include: t.Optional(
      t.UnionEnum(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress'], {
        example: 'progress,rssfeed',
        description: 'A comma separated list of what to include with the series.',
        default: undefined,
      }),
    ),
  }),
  updateSeriesParams: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
      description: 'The ID of the series.',
    }),
  }),
  updateSeriesBody: t.Object({
    name: t.Optional(SeriesNameSchema),
    description: t.Optional(SeriesDescriptionSchema),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
