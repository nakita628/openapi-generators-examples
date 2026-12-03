import { Hono } from 'hono'
import {
  getApiLogoutHandler,
  postApiLogoutHandler,
  getApiV1AgeRatingsHandler,
  getApiV1AnnouncementsHandler,
  putApiV1AnnouncementsHandler,
  getApiV1AuthorsHandler,
  getApiV1AuthorsNamesHandler,
  getApiV1AuthorsRolesHandler,
  getApiV1BooksHandler,
  getApiV1BooksDuplicatesHandler,
  postApiV1BooksImportHandler,
  getApiV1BooksLatestHandler,
  postApiV1BooksListHandler,
  patchApiV1BooksMetadataHandler,
  getApiV1BooksOndeckHandler,
  putApiV1BooksThumbnailsHandler,
  getApiV1BooksBookIdHandler,
  postApiV1BooksBookIdAnalyzeHandler,
  getApiV1BooksBookIdFileHandler,
  deleteApiV1BooksBookIdFileHandler,
  getApiV1BooksBookIdFileHandler2,
  getApiV1BooksBookIdManifestHandler,
  getApiV1BooksBookIdManifestDivinaHandler,
  getApiV1BooksBookIdManifestEpubHandler,
  getApiV1BooksBookIdManifestPdfHandler,
  patchApiV1BooksBookIdMetadataHandler,
  postApiV1BooksBookIdMetadataRefreshHandler,
  getApiV1BooksBookIdNextHandler,
  getApiV1BooksBookIdPagesHandler,
  getApiV1BooksBookIdPagesPageNumberHandler,
  getApiV1BooksBookIdPagesPageNumberRawHandler,
  getApiV1BooksBookIdPagesPageNumberThumbnailHandler,
  getApiV1BooksBookIdPositionsHandler,
  getApiV1BooksBookIdPreviousHandler,
  getApiV1BooksBookIdProgressionHandler,
  putApiV1BooksBookIdProgressionHandler,
  deleteApiV1BooksBookIdReadProgressHandler,
  patchApiV1BooksBookIdReadProgressHandler,
  getApiV1BooksBookIdReadlistsHandler,
  getApiV1BooksBookIdResourceResourceHandler,
  getApiV1BooksBookIdThumbnailHandler,
  getApiV1BooksBookIdThumbnailsHandler,
  postApiV1BooksBookIdThumbnailsHandler,
  getApiV1BooksBookIdThumbnailsThumbnailIdHandler,
  deleteApiV1BooksBookIdThumbnailsThumbnailIdHandler,
  putApiV1BooksBookIdThumbnailsThumbnailIdSelectedHandler,
  getApiV1ClaimHandler,
  postApiV1ClaimHandler,
  deleteApiV1ClientSettingsGlobalHandler,
  patchApiV1ClientSettingsGlobalHandler,
  getApiV1ClientSettingsGlobalListHandler,
  deleteApiV1ClientSettingsUserHandler,
  patchApiV1ClientSettingsUserHandler,
  getApiV1ClientSettingsUserListHandler,
  getApiV1CollectionsHandler,
  postApiV1CollectionsHandler,
  getApiV1CollectionsIdHandler,
  deleteApiV1CollectionsIdHandler,
  patchApiV1CollectionsIdHandler,
  getApiV1CollectionsIdSeriesHandler,
  getApiV1CollectionsIdThumbnailHandler,
  getApiV1CollectionsIdThumbnailsHandler,
  postApiV1CollectionsIdThumbnailsHandler,
  getApiV1CollectionsIdThumbnailsThumbnailIdHandler,
  deleteApiV1CollectionsIdThumbnailsThumbnailIdHandler,
  putApiV1CollectionsIdThumbnailsThumbnailIdSelectedHandler,
  postApiV1FilesystemHandler,
  getApiV1FontsFamiliesHandler,
  getApiV1FontsResourceFontFamilyCssHandler,
  getApiV1FontsResourceFontFamilyFontFileHandler,
  getApiV1GenresHandler,
  getApiV1HistoryHandler,
  getApiV1LanguagesHandler,
  getApiV1LibrariesHandler,
  postApiV1LibrariesHandler,
  getApiV1LibrariesLibraryIdHandler,
  putApiV1LibrariesLibraryIdHandler,
  deleteApiV1LibrariesLibraryIdHandler,
  patchApiV1LibrariesLibraryIdHandler,
  postApiV1LibrariesLibraryIdAnalyzeHandler,
  postApiV1LibrariesLibraryIdEmptyTrashHandler,
  postApiV1LibrariesLibraryIdMetadataRefreshHandler,
  postApiV1LibrariesLibraryIdScanHandler,
  getApiV1LoginSetCookieHandler,
  getApiV1Oauth2ProvidersHandler,
  getApiV1PageHashesHandler,
  putApiV1PageHashesHandler,
  getApiV1PageHashesUnknownHandler,
  getApiV1PageHashesUnknownPageHashThumbnailHandler,
  getApiV1PageHashesPageHashHandler,
  postApiV1PageHashesPageHashDeleteAllHandler,
  postApiV1PageHashesPageHashDeleteMatchHandler,
  getApiV1PageHashesPageHashThumbnailHandler,
  getApiV1PublishersHandler,
  getApiV1ReadlistsHandler,
  postApiV1ReadlistsHandler,
  postApiV1ReadlistsMatchComicrackHandler,
  getApiV1ReadlistsIdHandler,
  deleteApiV1ReadlistsIdHandler,
  patchApiV1ReadlistsIdHandler,
  getApiV1ReadlistsIdBooksHandler,
  getApiV1ReadlistsIdBooksBookIdNextHandler,
  getApiV1ReadlistsIdBooksBookIdPreviousHandler,
  getApiV1ReadlistsIdFileHandler,
  getApiV1ReadlistsIdReadProgressTachiyomiHandler,
  putApiV1ReadlistsIdReadProgressTachiyomiHandler,
  getApiV1ReadlistsIdThumbnailHandler,
  getApiV1ReadlistsIdThumbnailsHandler,
  postApiV1ReadlistsIdThumbnailsHandler,
  getApiV1ReadlistsIdThumbnailsThumbnailIdHandler,
  deleteApiV1ReadlistsIdThumbnailsThumbnailIdHandler,
  putApiV1ReadlistsIdThumbnailsThumbnailIdSelectedHandler,
  getApiV1ReleasesHandler,
  getApiV1SeriesHandler,
  getApiV1SeriesAlphabeticalGroupsHandler,
  getApiV1SeriesLatestHandler,
  postApiV1SeriesListHandler,
  postApiV1SeriesListAlphabeticalGroupsHandler,
  getApiV1SeriesNewHandler,
  getApiV1SeriesReleaseDatesHandler,
  getApiV1SeriesUpdatedHandler,
  getApiV1SeriesSeriesIdHandler,
  postApiV1SeriesSeriesIdAnalyzeHandler,
  getApiV1SeriesSeriesIdBooksHandler,
  getApiV1SeriesSeriesIdCollectionsHandler,
  getApiV1SeriesSeriesIdFileHandler,
  deleteApiV1SeriesSeriesIdFileHandler,
  patchApiV1SeriesSeriesIdMetadataHandler,
  postApiV1SeriesSeriesIdMetadataRefreshHandler,
  postApiV1SeriesSeriesIdReadProgressHandler,
  deleteApiV1SeriesSeriesIdReadProgressHandler,
  getApiV1SeriesSeriesIdThumbnailHandler,
  getApiV1SeriesSeriesIdThumbnailsHandler,
  postApiV1SeriesSeriesIdThumbnailsHandler,
  getApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler,
  deleteApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler,
  putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedHandler,
  getApiV1SettingsHandler,
  patchApiV1SettingsHandler,
  getApiV1SharingLabelsHandler,
  deleteApiV1SyncpointsMeHandler,
  getApiV1TagsHandler,
  getApiV1TagsBookHandler,
  getApiV1TagsSeriesHandler,
  deleteApiV1TasksHandler,
  postApiV1TransientBooksHandler,
  postApiV1TransientBooksIdAnalyzeHandler,
  getApiV1TransientBooksIdPagesPageNumberHandler,
  getApiV2AgeRatingsHandler,
  getApiV2AuthorsHandler,
  getApiV2AuthorsNamesHandler,
  getApiV2AuthorsRolesHandler,
  getApiV2GenresHandler,
  getApiV2LanguagesHandler,
  getApiV2PublishersHandler,
  getApiV2SeriesReleaseYearsHandler,
  getApiV2SeriesSeriesIdReadProgressTachiyomiHandler,
  putApiV2SeriesSeriesIdReadProgressTachiyomiHandler,
  getApiV2SharingLabelsHandler,
  getApiV2TagsHandler,
  getApiV2UsersHandler,
  postApiV2UsersHandler,
  getApiV2UsersAuthenticationActivityHandler,
  getApiV2UsersMeHandler,
  getApiV2UsersMeApiKeysHandler,
  postApiV2UsersMeApiKeysHandler,
  deleteApiV2UsersMeApiKeysKeyIdHandler,
  getApiV2UsersMeAuthenticationActivityHandler,
  patchApiV2UsersMePasswordHandler,
  deleteApiV2UsersIdHandler,
  patchApiV2UsersIdHandler,
  getApiV2UsersIdAuthenticationActivityLatestHandler,
  patchApiV2UsersIdPasswordHandler,
  getApiV3NotableEntitiesHandler,
  getApiV3NotableEntitiesKindsHandler,
  getApiV3NotableEntitiesNamesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/logout',
    getApiLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logout',
    postApiLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/age-ratings',
    getApiV1AgeRatingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/announcements',
    getApiV1AnnouncementsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/announcements',
    putApiV1AnnouncementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/authors',
    getApiV1AuthorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/authors/names',
    getApiV1AuthorsNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/authors/roles',
    getApiV1AuthorsRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books',
    getApiV1BooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/duplicates',
    getApiV1BooksDuplicatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/books/import',
    postApiV1BooksImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/latest',
    getApiV1BooksLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/books/list',
    postApiV1BooksListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/books/metadata',
    patchApiV1BooksMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/ondeck',
    getApiV1BooksOndeckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/books/thumbnails',
    putApiV1BooksThumbnailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId',
    getApiV1BooksBookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/books/:bookId/analyze',
    postApiV1BooksBookIdAnalyzeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/file',
    getApiV1BooksBookIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/books/:bookId/file',
    deleteApiV1BooksBookIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/file/*',
    getApiV1BooksBookIdFileHandler2(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/manifest',
    getApiV1BooksBookIdManifestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/manifest/divina',
    getApiV1BooksBookIdManifestDivinaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/manifest/epub',
    getApiV1BooksBookIdManifestEpubHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/manifest/pdf',
    getApiV1BooksBookIdManifestPdfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/books/:bookId/metadata',
    patchApiV1BooksBookIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/books/:bookId/metadata/refresh',
    postApiV1BooksBookIdMetadataRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/next',
    getApiV1BooksBookIdNextHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/pages',
    getApiV1BooksBookIdPagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber',
    getApiV1BooksBookIdPagesPageNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber/raw',
    getApiV1BooksBookIdPagesPageNumberRawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber/thumbnail',
    getApiV1BooksBookIdPagesPageNumberThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/positions',
    getApiV1BooksBookIdPositionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/previous',
    getApiV1BooksBookIdPreviousHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/progression',
    getApiV1BooksBookIdProgressionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/books/:bookId/progression',
    putApiV1BooksBookIdProgressionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/books/:bookId/read-progress',
    deleteApiV1BooksBookIdReadProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/books/:bookId/read-progress',
    patchApiV1BooksBookIdReadProgressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/readlists',
    getApiV1BooksBookIdReadlistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/resource/:resource',
    getApiV1BooksBookIdResourceResourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/thumbnail',
    getApiV1BooksBookIdThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/thumbnails',
    getApiV1BooksBookIdThumbnailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/books/:bookId/thumbnails',
    postApiV1BooksBookIdThumbnailsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId',
    getApiV1BooksBookIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId',
    deleteApiV1BooksBookIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId/selected',
    putApiV1BooksBookIdThumbnailsThumbnailIdSelectedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/claim',
    getApiV1ClaimHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/claim',
    postApiV1ClaimHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/client-settings/global',
    deleteApiV1ClientSettingsGlobalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/client-settings/global',
    patchApiV1ClientSettingsGlobalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/client-settings/global/list',
    getApiV1ClientSettingsGlobalListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/client-settings/user',
    deleteApiV1ClientSettingsUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/client-settings/user',
    patchApiV1ClientSettingsUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/client-settings/user/list',
    getApiV1ClientSettingsUserListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections',
    getApiV1CollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/collections',
    postApiV1CollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections/:id',
    getApiV1CollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/collections/:id',
    deleteApiV1CollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/collections/:id',
    patchApiV1CollectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections/:id/series',
    getApiV1CollectionsIdSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections/:id/thumbnail',
    getApiV1CollectionsIdThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections/:id/thumbnails',
    getApiV1CollectionsIdThumbnailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/collections/:id/thumbnails',
    postApiV1CollectionsIdThumbnailsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections/:id/thumbnails/:thumbnailId',
    getApiV1CollectionsIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/collections/:id/thumbnails/:thumbnailId',
    deleteApiV1CollectionsIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/collections/:id/thumbnails/:thumbnailId/selected',
    putApiV1CollectionsIdThumbnailsThumbnailIdSelectedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/filesystem',
    postApiV1FilesystemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/fonts/families',
    getApiV1FontsFamiliesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/fonts/resource/:fontFamily/css',
    getApiV1FontsResourceFontFamilyCssHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/fonts/resource/:fontFamily/:fontFile',
    getApiV1FontsResourceFontFamilyFontFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/genres',
    getApiV1GenresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/history',
    getApiV1HistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/languages',
    getApiV1LanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/libraries',
    getApiV1LibrariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/libraries',
    postApiV1LibrariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/libraries/:libraryId',
    getApiV1LibrariesLibraryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/libraries/:libraryId',
    putApiV1LibrariesLibraryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/libraries/:libraryId',
    deleteApiV1LibrariesLibraryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/libraries/:libraryId',
    patchApiV1LibrariesLibraryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/libraries/:libraryId/analyze',
    postApiV1LibrariesLibraryIdAnalyzeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/libraries/:libraryId/empty-trash',
    postApiV1LibrariesLibraryIdEmptyTrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/libraries/:libraryId/metadata/refresh',
    postApiV1LibrariesLibraryIdMetadataRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/libraries/:libraryId/scan',
    postApiV1LibrariesLibraryIdScanHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/login/set-cookie',
    getApiV1LoginSetCookieHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/oauth2/providers',
    getApiV1Oauth2ProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/page-hashes',
    getApiV1PageHashesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/page-hashes',
    putApiV1PageHashesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/page-hashes/unknown',
    getApiV1PageHashesUnknownHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/page-hashes/unknown/:pageHash/thumbnail',
    getApiV1PageHashesUnknownPageHashThumbnailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/page-hashes/:pageHash',
    getApiV1PageHashesPageHashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/page-hashes/:pageHash/delete-all',
    postApiV1PageHashesPageHashDeleteAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/page-hashes/:pageHash/delete-match',
    postApiV1PageHashesPageHashDeleteMatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/page-hashes/:pageHash/thumbnail',
    getApiV1PageHashesPageHashThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/publishers',
    getApiV1PublishersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists',
    getApiV1ReadlistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/readlists',
    postApiV1ReadlistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/readlists/match/comicrack',
    postApiV1ReadlistsMatchComicrackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id',
    getApiV1ReadlistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/readlists/:id',
    deleteApiV1ReadlistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/readlists/:id',
    patchApiV1ReadlistsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/books',
    getApiV1ReadlistsIdBooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/books/:bookId/next',
    getApiV1ReadlistsIdBooksBookIdNextHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/books/:bookId/previous',
    getApiV1ReadlistsIdBooksBookIdPreviousHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/file',
    getApiV1ReadlistsIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/read-progress/tachiyomi',
    getApiV1ReadlistsIdReadProgressTachiyomiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/readlists/:id/read-progress/tachiyomi',
    putApiV1ReadlistsIdReadProgressTachiyomiHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/thumbnail',
    getApiV1ReadlistsIdThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/thumbnails',
    getApiV1ReadlistsIdThumbnailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/readlists/:id/thumbnails',
    postApiV1ReadlistsIdThumbnailsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId',
    getApiV1ReadlistsIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId',
    deleteApiV1ReadlistsIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId/selected',
    putApiV1ReadlistsIdThumbnailsThumbnailIdSelectedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/releases',
    getApiV1ReleasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series',
    getApiV1SeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/alphabetical-groups',
    getApiV1SeriesAlphabeticalGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/latest',
    getApiV1SeriesLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/series/list',
    postApiV1SeriesListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/series/list/alphabetical-groups',
    postApiV1SeriesListAlphabeticalGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/new',
    getApiV1SeriesNewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/release-dates',
    getApiV1SeriesReleaseDatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/updated',
    getApiV1SeriesUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/:seriesId',
    getApiV1SeriesSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/series/:seriesId/analyze',
    postApiV1SeriesSeriesIdAnalyzeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/:seriesId/books',
    getApiV1SeriesSeriesIdBooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/:seriesId/collections',
    getApiV1SeriesSeriesIdCollectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/:seriesId/file',
    getApiV1SeriesSeriesIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/series/:seriesId/file',
    deleteApiV1SeriesSeriesIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/series/:seriesId/metadata',
    patchApiV1SeriesSeriesIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/series/:seriesId/metadata/refresh',
    postApiV1SeriesSeriesIdMetadataRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/series/:seriesId/read-progress',
    postApiV1SeriesSeriesIdReadProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/series/:seriesId/read-progress',
    deleteApiV1SeriesSeriesIdReadProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/:seriesId/thumbnail',
    getApiV1SeriesSeriesIdThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/:seriesId/thumbnails',
    getApiV1SeriesSeriesIdThumbnailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/series/:seriesId/thumbnails',
    postApiV1SeriesSeriesIdThumbnailsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId',
    getApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId',
    deleteApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId/selected',
    putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/settings',
    getApiV1SettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/settings',
    patchApiV1SettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sharing-labels',
    getApiV1SharingLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/syncpoints/me',
    deleteApiV1SyncpointsMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tags',
    getApiV1TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tags/book',
    getApiV1TagsBookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tags/series',
    getApiV1TagsSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tasks',
    deleteApiV1TasksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/transient-books',
    postApiV1TransientBooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/transient-books/:id/analyze',
    postApiV1TransientBooksIdAnalyzeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/transient-books/:id/pages/:pageNumber',
    getApiV1TransientBooksIdPagesPageNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/age-ratings',
    getApiV2AgeRatingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/authors',
    getApiV2AuthorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/authors/names',
    getApiV2AuthorsNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/authors/roles',
    getApiV2AuthorsRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/genres',
    getApiV2GenresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/languages',
    getApiV2LanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/publishers',
    getApiV2PublishersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/series/release-years',
    getApiV2SeriesReleaseYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/series/:seriesId/read-progress/tachiyomi',
    getApiV2SeriesSeriesIdReadProgressTachiyomiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/series/:seriesId/read-progress/tachiyomi',
    putApiV2SeriesSeriesIdReadProgressTachiyomiHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/sharing-labels',
    getApiV2SharingLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tags',
    getApiV2TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users',
    getApiV2UsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users',
    postApiV2UsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/authentication-activity',
    getApiV2UsersAuthenticationActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me',
    getApiV2UsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me/api-keys',
    getApiV2UsersMeApiKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/me/api-keys',
    postApiV2UsersMeApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/me/api-keys/:keyId',
    deleteApiV2UsersMeApiKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me/authentication-activity',
    getApiV2UsersMeAuthenticationActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/users/me/password',
    patchApiV2UsersMePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:id',
    deleteApiV2UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/users/:id',
    patchApiV2UsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:id/authentication-activity/latest',
    getApiV2UsersIdAuthenticationActivityLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/users/:id/password',
    patchApiV2UsersIdPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/notable-entities',
    getApiV3NotableEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/notable-entities/kinds',
    getApiV3NotableEntitiesKindsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/notable-entities/names',
    getApiV3NotableEntitiesNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
