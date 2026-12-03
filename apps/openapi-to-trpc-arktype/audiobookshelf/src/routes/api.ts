import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppriseApiUrlSchema,
  AuthorAsinSchema,
  AuthorDescriptionSchema,
  AuthorExpandedSchema,
  AuthorIdSchema,
  AuthorImagePathSchema,
  AuthorMergedSchema,
  AuthorNameSchema,
  AuthorSchema,
  AuthorSearchNameSchema,
  AuthorUpdatedSchema,
  AutoDownloadEpisodesSchema,
  BodyTemplateSchema,
  CollapseSeriesSchema,
  EmailSettingsSchema,
  EnabledSchema,
  EreaderDeviceObjectSchema,
  EreaderNameSchema,
  FilterBySchema,
  FolderIdSchema,
  ImageFormatSchema,
  ImageHeightSchema,
  ImageRawSchema,
  ImageUrlSchema,
  ImageWidthSchema,
  LibraryDisplayOrderSchema,
  LibraryFoldersSchema,
  LibraryIconSchema,
  LibraryIdNullableSchema,
  LibraryIdSchema,
  LibraryIncludeSchema,
  LibraryItemBaseSchema,
  LibraryItemIdSchema,
  LibraryMediaTypeSchema,
  LibraryNameSchema,
  LibraryProviderSchema,
  LibrarySchema,
  LibrarySettingsSchema,
  LimitSchema,
  MaxFailedAttemptsSchema,
  MaxNotificationQueueSchema,
  MediaTypeSchema,
  MinifiedSchema,
  NotificationEventNameSchema,
  NotificationEventSchema,
  NotificationIdSchema,
  NotificationSettingsSchema,
  NotificationTypeSchema,
  PageSchema,
  PodcastEpisodeSchema,
  PodcastIdSchema,
  PodcastSchema,
  RegionSchema,
  SeriesBooksSchema,
  SeriesDescriptionSchema,
  SeriesIdSchema,
  SeriesNameSchema,
  SeriesSchema,
  SeriesWithProgressAndRSSSchema,
  SortBySchema,
  SortDescSchema,
  TitleTemplateSchema,
  TotalSchema,
  UrlsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAuthorsId: t.procedure
    .input(type({ id: AuthorIdSchema, 'include?': 'string' }))
    .output(AuthorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsId: t.procedure.input(type({ id: AuthorIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAuthorsId: t.procedure
    .input(
      type({
        id: AuthorIdSchema,
        'name?': AuthorNameSchema,
        'description?': AuthorDescriptionSchema,
        'imagePath?': AuthorImagePathSchema,
        'asin?': AuthorAsinSchema,
      }),
    )
    .output(type(type(AuthorSchema).or(AuthorUpdatedSchema)).or(AuthorMergedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthorsIdImage: t.procedure
    .input(
      type({
        id: AuthorIdSchema,
        'token?': 'string',
        'ts?': 'number.integer',
        'width?': ImageWidthSchema,
        'height?': ImageHeightSchema,
        'format?': ImageFormatSchema,
        'raw?': ImageRawSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdImage: t.procedure
    .input(
      type({
        id: AuthorIdSchema,
        'token?': 'string',
        'ts?': 'number.integer',
        body: ImageUrlSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsIdImage: t.procedure
    .input(type({ id: AuthorIdSchema, 'token?': 'string', 'ts?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthorsIdImage: t.procedure
    .input(
      type({
        id: AuthorIdSchema,
        'token?': 'string',
        'ts?': 'number.integer',
        'width?': ImageWidthSchema,
        'height?': ImageHeightSchema,
        'format?': ImageFormatSchema,
        'raw?': ImageRawSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdMatch: t.procedure
    .input(
      type({
        id: AuthorIdSchema,
        'q?': AuthorSearchNameSchema,
        'asin?': AuthorAsinSchema,
        'region?': RegionSchema,
      }),
    )
    .output(type(AuthorSchema).or(AuthorUpdatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailsSettings: t.procedure.output(EmailSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiEmailsSettings: t.procedure
    .input(EmailSettingsSchema)
    .output(EmailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailsTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEmailsEreaderDevices: t.procedure
    .input(type({ 'ereaderDevices?': type(EreaderDeviceObjectSchema).array() }))
    .output(type({ 'ereaderDevices?': type(EreaderDeviceObjectSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailsSendEbookToDevice: t.procedure
    .input(type({ 'libraryItemId?': LibraryItemIdSchema, 'deviceName?': EreaderNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraries: t.procedure
    .output(type({ 'libraries?': type(LibrarySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraries: t.procedure
    .input(
      type({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        'displayOrder?': LibraryDisplayOrderSchema,
        'icon?': LibraryIconSchema,
        'mediaType?': LibraryMediaTypeSchema,
        'provider?': LibraryProviderSchema,
        'settings?': LibrarySettingsSchema,
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesId: t.procedure
    .input(type({ id: LibraryIdSchema, 'include?': 'string', 'minified?': 'number.integer >= 0' }))
    .output(LibrarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesId: t.procedure
    .input(type({ id: LibraryIdSchema }))
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLibrariesId: t.procedure
    .input(
      type({
        id: LibraryIdSchema,
        'name?': LibraryNameSchema,
        'folders?': LibraryFoldersSchema,
        'displayOrder?': LibraryDisplayOrderSchema,
        'icon?': LibraryIconSchema,
        'mediaType?': LibraryMediaTypeSchema,
        'provider?': LibraryProviderSchema,
        'settings?': LibrarySettingsSchema,
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdAuthors: t.procedure
    .input(type({ id: LibraryIdSchema }))
    .output(type({ 'authors?': type(AuthorExpandedSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdItems: t.procedure
    .input(
      type({
        id: LibraryIdSchema,
        'limit?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string',
        'desc?': 'number.integer',
        'filter?': 'string',
        'include?': 'string',
        'minified?': 'number.integer >= 0',
        'collapseSeries?': 'number.integer',
      }),
    )
    .output(
      type({
        'results?': type(LibraryItemBaseSchema).array(),
        'total?': TotalSchema,
        'limit?': LimitSchema,
        'page?': PageSchema,
        'sortBy?': SortBySchema,
        'sortDesc?': SortDescSchema,
        'filterBy?': FilterBySchema,
        'mediaType?': MediaTypeSchema,
        'minified?': MinifiedSchema,
        'collapseSeries?': CollapseSeriesSchema,
        'include?': LibraryIncludeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesIdIssues: t.procedure
    .input(type({ id: LibraryIdSchema }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeries: t.procedure
    .input(
      type({
        id: LibraryIdSchema,
        'limit?': 'number.integer',
        'page?': 'number.integer',
        'sort?':
          "'name' | 'numBooks' | 'totalDuration' | 'addedAt' | 'lastBookAdded' | 'lastBookUpdated'",
        'desc?': 'number.integer',
        'filter?': 'string',
        'include?': 'string',
        'minified?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'results?': type(SeriesBooksSchema).array(),
        'total?': TotalSchema,
        'limit?': LimitSchema,
        'page?': PageSchema,
        'sortBy?': SortBySchema,
        'sortDesc?': SortDescSchema,
        'filterBy?': FilterBySchema,
        'minified?': MinifiedSchema,
        'include?': LibraryIncludeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeriesSeriesId: t.procedure
    .input(
      type({
        id: LibraryIdSchema,
        seriesId: SeriesIdSchema,
        'limit?': 'number.integer',
        'page?': 'number.integer',
        'sort?':
          "'name' | 'numBooks' | 'totalDuration' | 'addedAt' | 'lastBookAdded' | 'lastBookUpdated'",
        'desc?': 'number.integer',
        'filter?': 'string',
        'minified?': 'number.integer >= 0',
        'include?': 'string',
      }),
    )
    .output(SeriesWithProgressAndRSSSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotifications: t.procedure
    .output(
      type({
        'data?': type({ 'events?': type(NotificationEventSchema).array() }),
        'settings?': NotificationSettingsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotifications: t.procedure
    .input(
      type({
        'libraryId?': LibraryIdNullableSchema,
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        'enabled?': EnabledSchema,
        'type?': NotificationTypeSchema,
      }),
    )
    .output(type({ 'settings?': NotificationSettingsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotifications: t.procedure
    .input(
      type({
        'appriseApiUrl?': AppriseApiUrlSchema,
        'maxFailedAttempts?': MaxFailedAttemptsSchema,
        'maxNotificationQueue?': MaxNotificationQueueSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationdata: t.procedure
    .output(type({ 'events?': type(NotificationEventSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsTest: t.procedure.input(type({ 'fail?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiNotificationsId: t.procedure
    .input(type({ id: NotificationIdSchema }))
    .output(type({ 'settings?': NotificationSettingsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotificationsId: t.procedure
    .input(
      type({
        id: NotificationIdSchema,
        'libraryId?': LibraryIdSchema,
        'eventName?': NotificationEventNameSchema,
        'urls?': UrlsSchema,
        'titleTemplate?': TitleTemplateSchema,
        'bodyTemplate?': BodyTemplateSchema,
        'enabled?': EnabledSchema,
        'type?': NotificationTypeSchema,
      }),
    )
    .output(type({ 'settings?': NotificationSettingsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsIdTest: t.procedure.input(type({ id: NotificationIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPodcasts: t.procedure
    .input(PodcastSchema)
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsFeed: t.procedure
    .input(type({ 'rssFeed?': type('string').describe('The RSS feed URL of the podcast') }))
    .output(type({ 'podcast?': PodcastSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlParse: t.procedure
    .input(type({ 'opmlText?': 'string' }))
    .output(type({ 'feeds?': type(type({ 'title?': 'string', 'feedUrl?': 'string' })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlCreate: t.procedure
    .input(
      type({
        'feeds?': 'string[]',
        'libraryId?': LibraryIdSchema,
        'folderId?': FolderIdSchema,
        'autoDownloadEpisodes?': AutoDownloadEpisodesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdChecknew: t.procedure
    .input(type({ id: PodcastIdSchema, 'limit?': 'number.integer' }))
    .output(type({ 'episodes?': type(PodcastEpisodeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdClearQueue: t.procedure.input(type({ id: PodcastIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPodcastsIdDownloads: t.procedure
    .input(type({ id: PodcastIdSchema }))
    .output(type({ 'downloads?': type(PodcastEpisodeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdSearchEpisode: t.procedure
    .input(type({ id: PodcastIdSchema, title: 'string' }))
    .output(type({ 'episodes?': type(PodcastEpisodeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdDownloadEpisodes: t.procedure
    .input(type({ id: PodcastIdSchema, body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdMatchEpisodes: t.procedure
    .input(type({ id: PodcastIdSchema, 'override?': 'string' }))
    .output(type({ 'numEpisodesUpdated?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(type({ id: PodcastIdSchema, episodeId: PodcastIdSchema }))
    .output(PodcastEpisodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(type({ id: PodcastIdSchema, episodeId: PodcastIdSchema, 'hard?': 'string' }))
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(type({ id: PodcastIdSchema, episodeId: PodcastIdSchema, body: type({}) }))
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesId: t.procedure
    .input(
      type({
        id: SeriesIdSchema,
        'include?': type(
          "'progress' | 'rssfeed' | 'progress,rssfeed' | 'rssfeed,progress'",
        ).describe('A comma separated list of what to include with the series.'),
      }),
    )
    .output(SeriesWithProgressAndRSSSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSeriesId: t.procedure
    .input(
      type({
        id: SeriesIdSchema,
        'name?': SeriesNameSchema,
        'description?': SeriesDescriptionSchema,
      }),
    )
    .output(SeriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
