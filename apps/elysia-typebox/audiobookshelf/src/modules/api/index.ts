import { Elysia, t } from 'elysia'
import {
  AudioTrackSchema,
  EmailSettingsSchema,
  EreaderDeviceObjectSchema,
  NotificationSchema,
  NotificationEventSchema,
  NotificationSettingsSchema,
  PodcastSchema,
  PodcastEpisodeSchema,
  PodcastMetadataSchema,
  AddedAtSchema,
  AppriseApiUrlSchema,
  AudioFileSchema,
  AudioMetaTagsSchema,
  AuthorSchema,
  AuthorAsinSchema,
  AuthorDescriptionSchema,
  AuthorExpandedSchema,
  AuthorIdSchema,
  AuthorImagePathSchema,
  AuthorMergedSchema,
  AuthorNameSchema,
  AuthorSearchNameSchema,
  AuthorSeriesSchema,
  AuthorUpdatedSchema,
  AutoDownloadEpisodesSchema,
  BodyTemplateSchema,
  BookChapterSchema,
  BookCoverPathSchema,
  BookMetadataBaseSchema,
  BookMetadataMinifiedSchema,
  BookMinifiedSchema,
  CollapseSeriesSchema,
  CreatedAtSchema,
  DurationSecSchema,
  EnabledSchema,
  EreaderNameSchema,
  FileMetadataSchema,
  FilterBySchema,
  FolderSchema,
  FolderIdSchema,
  ImageFormatSchema,
  ImageHeightSchema,
  ImageRawSchema,
  ImageUrlSchema,
  ImageWidthSchema,
  InodeSchema,
  LibrarySchema,
  LibraryDisplayOrderSchema,
  LibraryFoldersSchema,
  LibraryIconSchema,
  LibraryIdSchema,
  LibraryIdNullableSchema,
  LibraryIncludeSchema,
  LibraryItemBaseSchema,
  LibraryItemIdSchema,
  LibraryItemMinifiedSchema,
  LibraryItemSequenceSchema,
  LibraryMediaTypeSchema,
  LibraryNameSchema,
  LibraryProviderSchema,
  LibrarySettingsSchema,
  LimitSchema,
  MaxFailedAttemptsSchema,
  MaxNotificationQueueSchema,
  MediaMinifiedSchema,
  MediaTypeSchema,
  MinifiedSchema,
  NotificationEventNameSchema,
  NotificationIdSchema,
  NotificationTypeSchema,
  OldLibraryItemIdSchema,
  OldPodcastIdSchema,
  PageSchema,
  PodcastIdSchema,
  RegionSchema,
  SequenceSchema,
  SeriesSchema,
  SeriesBooksSchema,
  SeriesDescriptionSchema,
  SeriesIdSchema,
  SeriesNameSchema,
  SeriesProgressSchema,
  SeriesWithProgressAndRSSSchema,
  SizeSchema,
  SortBySchema,
  SortDescSchema,
  TagsSchema,
  TitleTemplateSchema,
  TotalSchema,
  UpdatedAtSchema,
  UrlsSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AudioTrack: AudioTrackSchema,
    EmailSettings: EmailSettingsSchema,
    EreaderDeviceObject: EreaderDeviceObjectSchema,
    Notification: NotificationSchema,
    NotificationEvent: NotificationEventSchema,
    NotificationSettings: NotificationSettingsSchema,
    Podcast: PodcastSchema,
    PodcastEpisode: PodcastEpisodeSchema,
    PodcastMetadata: PodcastMetadataSchema,
    AddedAt: AddedAtSchema,
    AppriseApiUrl: AppriseApiUrlSchema,
    AudioFile: AudioFileSchema,
    AudioMetaTags: AudioMetaTagsSchema,
    Author: AuthorSchema,
    AuthorAsin: AuthorAsinSchema,
    AuthorDescription: AuthorDescriptionSchema,
    AuthorExpanded: AuthorExpandedSchema,
    AuthorId: AuthorIdSchema,
    AuthorImagePath: AuthorImagePathSchema,
    AuthorMerged: AuthorMergedSchema,
    AuthorName: AuthorNameSchema,
    AuthorSearchName: AuthorSearchNameSchema,
    AuthorSeries: AuthorSeriesSchema,
    AuthorUpdated: AuthorUpdatedSchema,
    AutoDownloadEpisodes: AutoDownloadEpisodesSchema,
    BodyTemplate: BodyTemplateSchema,
    BookChapter: BookChapterSchema,
    BookCoverPath: BookCoverPathSchema,
    BookMetadataBase: BookMetadataBaseSchema,
    BookMetadataMinified: BookMetadataMinifiedSchema,
    BookMinified: BookMinifiedSchema,
    CollapseSeries: CollapseSeriesSchema,
    CreatedAt: CreatedAtSchema,
    DurationSec: DurationSecSchema,
    Enabled: EnabledSchema,
    EreaderName: EreaderNameSchema,
    FileMetadata: FileMetadataSchema,
    FilterBy: FilterBySchema,
    Folder: FolderSchema,
    FolderId: FolderIdSchema,
    ImageFormat: ImageFormatSchema,
    ImageHeight: ImageHeightSchema,
    ImageRaw: ImageRawSchema,
    ImageUrl: ImageUrlSchema,
    ImageWidth: ImageWidthSchema,
    Inode: InodeSchema,
    Library: LibrarySchema,
    LibraryDisplayOrder: LibraryDisplayOrderSchema,
    LibraryFolders: LibraryFoldersSchema,
    LibraryIcon: LibraryIconSchema,
    LibraryId: LibraryIdSchema,
    LibraryIdNullable: LibraryIdNullableSchema,
    LibraryInclude: LibraryIncludeSchema,
    LibraryItemBase: LibraryItemBaseSchema,
    LibraryItemId: LibraryItemIdSchema,
    LibraryItemMinified: LibraryItemMinifiedSchema,
    LibraryItemSequence: LibraryItemSequenceSchema,
    LibraryMediaType: LibraryMediaTypeSchema,
    LibraryName: LibraryNameSchema,
    LibraryProvider: LibraryProviderSchema,
    LibrarySettings: LibrarySettingsSchema,
    Limit: LimitSchema,
    MaxFailedAttempts: MaxFailedAttemptsSchema,
    MaxNotificationQueue: MaxNotificationQueueSchema,
    MediaMinified: MediaMinifiedSchema,
    MediaType: MediaTypeSchema,
    Minified: MinifiedSchema,
    NotificationEventName: NotificationEventNameSchema,
    NotificationId: NotificationIdSchema,
    NotificationType: NotificationTypeSchema,
    OldLibraryItemId: OldLibraryItemIdSchema,
    OldPodcastId: OldPodcastIdSchema,
    Page: PageSchema,
    PodcastId: PodcastIdSchema,
    Region: RegionSchema,
    Sequence: SequenceSchema,
    Series: SeriesSchema,
    SeriesBooks: SeriesBooksSchema,
    SeriesDescription: SeriesDescriptionSchema,
    SeriesId: SeriesIdSchema,
    SeriesName: SeriesNameSchema,
    SeriesProgress: SeriesProgressSchema,
    SeriesWithProgressAndRSS: SeriesWithProgressAndRSSSchema,
    Size: SizeSchema,
    SortBy: SortBySchema,
    SortDesc: SortDescSchema,
    Tags: TagsSchema,
    TitleTemplate: TitleTemplateSchema,
    Total: TotalSchema,
    UpdatedAt: UpdatedAtSchema,
    Urls: UrlsSchema,
  })
  .get('/api/authors/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAuthorByIdParams,
    query: ApiModel.getAuthorByIdQuery,
    response: { 200: 'Author', 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Get an author by ID',
      description:
        "Get an author by ID. The author's books and series can be included in the response.",
      operationId: 'getAuthorById',
    },
  })
  .delete('/api/authors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAuthorByIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Delete an author by ID',
      description: 'Delete an author by ID. This will remove the author from all books.',
      operationId: 'deleteAuthorById',
    },
  })
  .patch('/api/authors/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAuthorByIdParams,
    body: ApiModel.updateAuthorByIdBody,
    response: { 200: ApiModel.updateAuthorByIdResponse200, 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Update an author by ID',
      description:
        "Update an author by ID. The author's name and description can be updated. This endpoint will merge two authors if the new author name matches another author name in the database.",
      operationId: 'updateAuthorById',
    },
  })
  .get('/api/authors/:id/image', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAuthorImageByIdParams,
    query: ApiModel.getAuthorImageByIdQuery,
    body: ApiModel.getAuthorImageByIdBody,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Get an author image by author ID',
      description:
        'Get an author image by author ID. The image will be returned in the requested format and size.',
      operationId: 'getAuthorImageById',
    },
  })
  .post('/api/authors/:id/image', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addAuthorImageByIdParams,
    query: ApiModel.addAuthorImageByIdQuery,
    body: 'ImageUrl',
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Add an author image to the server',
      description:
        'Add an author image to the server. The image will be downloaded from the provided URL and stored on the server.',
      operationId: 'addAuthorImageById',
    },
  })
  .delete('/api/authors/:id/image', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAuthorImageByIdParams,
    query: ApiModel.deleteAuthorImageByIdQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Delete an author image by author ID',
      description:
        'Delete an author image by author ID. This will remove the image from the server and the database.',
      operationId: 'deleteAuthorImageById',
    },
  })
  .patch('/api/authors/:id/image', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAuthorImageByIdParams,
    query: ApiModel.updateAuthorImageByIdQuery,
    body: ApiModel.updateAuthorImageByIdBody,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Update an author image by author ID',
      description:
        'Update an author image by author ID. The image will be resized if the width, height, or format is provided.',
      operationId: 'updateAuthorImageById',
    },
  })
  .post('/api/authors/:id/match', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.matchAuthorByIdParams,
    body: ApiModel.matchAuthorByIdBody,
    response: { 200: ApiModel.matchAuthorByIdResponse200, 404: t.Void() },
    detail: {
      tags: ['Authors'],
      summary: 'Match the author against Audible using quick match',
      description:
        "Match the author against Audible using quick match. Quick match updates the author's description and image (if no image already existed) with information from audible. Either `asin` or `q` must be provided, with `asin` taking priority if both are provided.",
      operationId: 'matchAuthorById',
    },
  })
  .get('/api/emails/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EmailSettings' },
    detail: {
      tags: ['Email'],
      summary: 'Get email settings',
      description: 'Get email settings for sending e-books to e-readers.',
      operationId: 'getEmailSettings',
    },
  })
  .patch('/api/emails/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailSettings',
    response: { 200: 'EmailSettings' },
    detail: {
      tags: ['Email'],
      summary: 'Update email settings',
      operationId: 'updateEmailSettings',
    },
  })
  .post('/api/emails/test', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Email'], summary: 'Send test email', operationId: 'sendTestEmail' },
  })
  .post('/api/emails/ereader-devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateEReaderDevicesBody,
    response: { 200: ApiModel.updateEReaderDevicesResponse200, 400: t.Void() },
    detail: {
      tags: ['Email'],
      summary: 'Update e-reader devices',
      operationId: 'updateEReaderDevices',
    },
  })
  .post('/api/emails/send-ebook-to-device', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.sendEBookToDeviceBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Email'], summary: 'Send ebook to device', operationId: 'sendEBookToDevice' },
  })
  .get('/api/libraries', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getLibrariesResponse200 },
    detail: {
      tags: ['Libraries'],
      summary: 'Get all libraries on server',
      description: 'Get all libraries on server.',
      operationId: 'getLibraries',
    },
  })
  .post('/api/libraries', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createLibraryBody,
    response: { 200: 'Library', 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Create a new library on server',
      description: 'Create a new library on server.',
      operationId: 'createLibrary',
    },
  })
  .get('/api/libraries/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLibraryByIdParams,
    query: ApiModel.getLibraryByIdQuery,
    response: { 200: 'Library', 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Get a single library by ID on server',
      description: 'Get a single library by ID on server.',
      operationId: 'getLibraryById',
    },
  })
  .delete('/api/libraries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLibraryByIdParams,
    response: { 200: 'Library', 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Delete a single library by ID on server',
      description: 'Delete a single library by ID on server and return the deleted object.',
      operationId: 'deleteLibraryById',
    },
  })
  .patch('/api/libraries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLibraryByIdParams,
    body: ApiModel.updateLibraryByIdBody,
    response: { 200: 'Library', 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Update a single library by ID on server',
      description: 'Update a single library by ID on server.',
      operationId: 'updateLibraryById',
    },
  })
  .get('/api/libraries/:id/authors', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLibraryAuthorsParams,
    response: { 200: ApiModel.getLibraryAuthorsResponse200, 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Get all authors in a library',
      description: 'Get all authors in a library by ID on server.',
      operationId: 'getLibraryAuthors',
    },
  })
  .get('/api/libraries/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLibraryItemsParams,
    query: ApiModel.getLibraryItemsQuery,
    response: { 200: ApiModel.getLibraryItemsResponse200, 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Get items in a library',
      description: 'Get items in a library by ID on server.',
      operationId: 'getLibraryItems',
    },
  })
  .delete('/api/libraries/:id/issues', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLibraryIssuesParams,
    response: { 200: ApiModel.deleteLibraryIssuesResponse200, 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Delete items with issues in a library.',
      description:
        'Delete all items with issues in a library by library ID on the server. This only removes the items from the ABS database and does not delete media files.',
      operationId: 'deleteLibraryIssues',
    },
  })
  .get('/api/libraries/:id/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLibrarySeriesParams,
    query: ApiModel.getLibrarySeriesQuery,
    response: { 200: ApiModel.getLibrarySeriesResponse200, 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Get library series',
      description: 'Get series in a library. Filtering and sorting can be applied.',
      operationId: 'getLibrarySeries',
    },
  })
  .get('/api/libraries/:id/series/:seriesId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLibrarySeriesByIdParams,
    query: ApiModel.getLibrarySeriesByIdQuery,
    response: { 200: 'SeriesWithProgressAndRSS', 404: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Get single series in library',
      description:
        'Get a single series in a library by ID on server. This endpoint is deprecated and `/api/series/{id}` should be used instead.',
      operationId: 'getLibrarySeriesById',
    },
  })
  .get('/api/notifications', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getNotificationsResponse200, 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Get notification settings',
      description: 'Get all Apprise notification events and notification settings for server.',
      operationId: 'getNotifications',
    },
  })
  .post('/api/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createNotificationBody,
    response: { 200: ApiModel.createNotificationResponse200, 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Create notification settings',
      description: 'Create or update Notification settings.',
      operationId: 'createNotification',
    },
  })
  .patch('/api/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.configureNotificationSettingsBody,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Update select notification settings',
      description:
        'Update the URL, max failed attempts, and maximum notifications that can be queued for Apprise.',
      operationId: 'configureNotificationSettings',
    },
  })
  .get('/api/notificationdata', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getNotificationEventDataResponse200, 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Get notification event data',
      description: 'Get all Apprise notification event data for the server.',
      operationId: 'getNotificationEventData',
    },
  })
  .get('/api/notifications/test', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.sendDefaultTestNotificationQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Send general test notification',
      description: 'Send a test notification.',
      operationId: 'sendDefaultTestNotification',
    },
  })
  .delete('/api/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteNotificationParams,
    response: { 200: ApiModel.deleteNotificationResponse200, 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Delete a notification',
      description: 'Delete the notification by ID and return the notification settings.',
      operationId: 'deleteNotification',
    },
  })
  .patch('/api/notifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateNotificationParams,
    body: ApiModel.updateNotificationBody,
    response: { 200: ApiModel.updateNotificationResponse200, 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Update a notification',
      description: 'Update an individual Notification by ID',
      operationId: 'updateNotification',
    },
  })
  .get('/api/notifications/:id/test', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sendTestNotificationParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Notification'],
      summary: 'Send a test notification',
      description: 'Send a test to the given notification by ID.',
      operationId: 'sendTestNotification',
    },
  })
  .post('/api/podcasts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Podcast',
    response: { 200: 'Podcast', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Podcasts'], summary: 'Create a new podcast', operationId: 'createPodcast' },
  })
  .post('/api/podcasts/feed', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.getPodcastFeedBody,
    response: {
      200: ApiModel.getPodcastFeedResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: { tags: ['Podcasts'], summary: 'Get podcast feed', operationId: 'getPodcastFeed' },
  })
  .post('/api/podcasts/opml/parse', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.getFeedsFromOPMLTextBody,
    response: { 200: ApiModel.getFeedsFromOPMLTextResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Get feeds from OPML text',
      description: 'Parse OPML text and return an array of feeds',
      operationId: 'getFeedsFromOPMLText',
    },
  })
  .post('/api/podcasts/opml/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.bulkCreatePodcastsFromOpmlFeedUrlsBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Bulk create podcasts from OPML feed URLs',
      operationId: 'bulkCreatePodcastsFromOpmlFeedUrls',
    },
  })
  .get('/api/podcasts/:id/checknew', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.checkNewEpisodesParams,
    query: ApiModel.checkNewEpisodesQuery,
    response: {
      200: ApiModel.checkNewEpisodesResponse200,
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Podcasts'],
      summary: 'Check and download new episodes',
      operationId: 'checkNewEpisodes',
    },
  })
  .get('/api/podcasts/:id/clear-queue', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearEpisodeDownloadQueueParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Clear episode download queue',
      operationId: 'clearEpisodeDownloadQueue',
    },
  })
  .get('/api/podcasts/:id/downloads', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEpisodeDownloadsParams,
    response: { 200: ApiModel.getEpisodeDownloadsResponse200, 404: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Get episode downloads',
      operationId: 'getEpisodeDownloads',
    },
  })
  .get('/api/podcasts/:id/search-episode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.findEpisodeParams,
    query: ApiModel.findEpisodeQuery,
    response: { 200: ApiModel.findEpisodeResponse200, 404: t.Void(), 500: t.Void() },
    detail: { tags: ['Podcasts'], summary: 'Find episode by title', operationId: 'findEpisode' },
  })
  .post('/api/podcasts/:id/download-episodes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadEpisodesParams,
    body: ApiModel.downloadEpisodesBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Download podcast episodes',
      operationId: 'downloadEpisodes',
    },
  })
  .post('/api/podcasts/:id/match-episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quickMatchEpisodesParams,
    query: ApiModel.quickMatchEpisodesQuery,
    response: { 200: ApiModel.quickMatchEpisodesResponse200, 403: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Quick match podcast episodes',
      operationId: 'quickMatchEpisodes',
    },
  })
  .get('/api/podcasts/:id/episode/:episodeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEpisodeParams,
    response: { 200: 'PodcastEpisode', 404: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Get a specific podcast episode',
      operationId: 'getEpisode',
    },
  })
  .delete('/api/podcasts/:id/episode/:episodeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeEpisodeParams,
    query: ApiModel.removeEpisodeQuery,
    response: { 200: 'Podcast', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Remove a podcast episode',
      operationId: 'removeEpisode',
    },
  })
  .patch('/api/podcasts/:id/episode/:episodeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEpisodeParams,
    body: ApiModel.updateEpisodeBody,
    response: { 200: 'Podcast', 404: t.Void() },
    detail: {
      tags: ['Podcasts'],
      summary: 'Update a podcast episode',
      operationId: 'updateEpisode',
    },
  })
  .get('/api/series/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSeriesParams,
    body: ApiModel.getSeriesBody,
    response: { 200: 'SeriesWithProgressAndRSS', 404: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get series',
      description: 'Get a series by ID.',
      operationId: 'getSeries',
    },
  })
  .patch('/api/series/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSeriesParams,
    body: ApiModel.updateSeriesBody,
    response: { 200: 'Series', 404: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Update series',
      description: 'Update a series by ID.',
      operationId: 'updateSeries',
    },
  })
