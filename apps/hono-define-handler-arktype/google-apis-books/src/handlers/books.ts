import { Hono } from 'hono'
import {
  postBooksV1CloudloadingAddBookHandler,
  postBooksV1CloudloadingDeleteBookHandler,
  postBooksV1CloudloadingUpdateBookHandler,
  getBooksV1DictionaryListOfflineMetadataHandler,
  getBooksV1FamilysharingGetFamilyInfoHandler,
  postBooksV1FamilysharingShareHandler,
  postBooksV1FamilysharingUnshareHandler,
  getBooksV1MyconfigGetUserSettingsHandler,
  postBooksV1MyconfigReleaseDownloadAccessHandler,
  postBooksV1MyconfigRequestAccessHandler,
  postBooksV1MyconfigSyncVolumeLicensesHandler,
  postBooksV1MyconfigUpdateUserSettingsHandler,
  getBooksV1MylibraryAnnotationsHandler,
  postBooksV1MylibraryAnnotationsHandler,
  postBooksV1MylibraryAnnotationsSummaryHandler,
  putBooksV1MylibraryAnnotationsAnnotationIdHandler,
  deleteBooksV1MylibraryAnnotationsAnnotationIdHandler,
  getBooksV1MylibraryBookshelvesHandler,
  getBooksV1MylibraryBookshelvesShelfHandler,
  postBooksV1MylibraryBookshelvesShelfAddVolumeHandler,
  postBooksV1MylibraryBookshelvesShelfClearVolumesHandler,
  postBooksV1MylibraryBookshelvesShelfMoveVolumeHandler,
  postBooksV1MylibraryBookshelvesShelfRemoveVolumeHandler,
  getBooksV1MylibraryBookshelvesShelfVolumesHandler,
  getBooksV1MylibraryReadingpositionsVolumeIdHandler,
  postBooksV1MylibraryReadingpositionsVolumeIdSetPositionHandler,
  getBooksV1NotificationGetHandler,
  getBooksV1OnboardingListCategoriesHandler,
  getBooksV1OnboardingListCategoryVolumesHandler,
  getBooksV1PersonalizedstreamGetHandler,
  postBooksV1PromoofferAcceptHandler,
  postBooksV1PromoofferDismissHandler,
  getBooksV1PromoofferGetHandler,
  getBooksV1SeriesGetHandler,
  getBooksV1SeriesMembershipGetHandler,
  getBooksV1UsersUserIdBookshelvesHandler,
  getBooksV1UsersUserIdBookshelvesShelfHandler,
  getBooksV1UsersUserIdBookshelvesShelfVolumesHandler,
  getBooksV1VolumesHandler,
  getBooksV1VolumesMybooksHandler,
  getBooksV1VolumesRecommendedHandler,
  postBooksV1VolumesRecommendedRateHandler,
  getBooksV1VolumesUseruploadedHandler,
  getBooksV1VolumesVolumeIdHandler,
  getBooksV1VolumesVolumeIdAssociatedHandler,
  getBooksV1VolumesVolumeIdLayersLayerIdHandler,
  getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdHandler,
  getBooksV1VolumesVolumeIdLayersLayerIdDataHandler,
  getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdHandler,
  getBooksV1VolumesVolumeIdLayersummaryHandler,
  getBooksV1VolumesVolumeIdLayersummarySummaryIdHandler,
} from '../routes'

export const booksHandler = new Hono()
  .post(
    '/books/v1/cloudloading/addBook',
    postBooksV1CloudloadingAddBookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/cloudloading/deleteBook',
    postBooksV1CloudloadingDeleteBookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/cloudloading/updateBook',
    postBooksV1CloudloadingUpdateBookHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/dictionary/listOfflineMetadata',
    getBooksV1DictionaryListOfflineMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/familysharing/getFamilyInfo',
    getBooksV1FamilysharingGetFamilyInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/familysharing/share',
    postBooksV1FamilysharingShareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/familysharing/unshare',
    postBooksV1FamilysharingUnshareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/myconfig/getUserSettings',
    getBooksV1MyconfigGetUserSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/myconfig/releaseDownloadAccess',
    postBooksV1MyconfigReleaseDownloadAccessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/myconfig/requestAccess',
    postBooksV1MyconfigRequestAccessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/myconfig/syncVolumeLicenses',
    postBooksV1MyconfigSyncVolumeLicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/myconfig/updateUserSettings',
    postBooksV1MyconfigUpdateUserSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/mylibrary/annotations',
    getBooksV1MylibraryAnnotationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/mylibrary/annotations',
    postBooksV1MylibraryAnnotationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/mylibrary/annotations/summary',
    postBooksV1MylibraryAnnotationsSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/books/v1/mylibrary/annotations/:annotationId',
    putBooksV1MylibraryAnnotationsAnnotationIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/books/v1/mylibrary/annotations/:annotationId',
    deleteBooksV1MylibraryAnnotationsAnnotationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/mylibrary/bookshelves',
    getBooksV1MylibraryBookshelvesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/mylibrary/bookshelves/:shelf',
    getBooksV1MylibraryBookshelvesShelfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/addVolume',
    postBooksV1MylibraryBookshelvesShelfAddVolumeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/clearVolumes',
    postBooksV1MylibraryBookshelvesShelfClearVolumesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/moveVolume',
    postBooksV1MylibraryBookshelvesShelfMoveVolumeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/removeVolume',
    postBooksV1MylibraryBookshelvesShelfRemoveVolumeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/mylibrary/bookshelves/:shelf/volumes',
    getBooksV1MylibraryBookshelvesShelfVolumesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/mylibrary/readingpositions/:volumeId',
    getBooksV1MylibraryReadingpositionsVolumeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/mylibrary/readingpositions/:volumeId/setPosition',
    postBooksV1MylibraryReadingpositionsVolumeIdSetPositionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/books/v1/notification/get',
    getBooksV1NotificationGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/onboarding/listCategories',
    getBooksV1OnboardingListCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/onboarding/listCategoryVolumes',
    getBooksV1OnboardingListCategoryVolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/personalizedstream/get',
    getBooksV1PersonalizedstreamGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/promooffer/accept',
    postBooksV1PromoofferAcceptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/promooffer/dismiss',
    postBooksV1PromoofferDismissHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/promooffer/get',
    getBooksV1PromoofferGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/series/get',
    getBooksV1SeriesGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/series/membership/get',
    getBooksV1SeriesMembershipGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/users/:userId/bookshelves',
    getBooksV1UsersUserIdBookshelvesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/users/:userId/bookshelves/:shelf',
    getBooksV1UsersUserIdBookshelvesShelfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/users/:userId/bookshelves/:shelf/volumes',
    getBooksV1UsersUserIdBookshelvesShelfVolumesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes',
    getBooksV1VolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/mybooks',
    getBooksV1VolumesMybooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/recommended',
    getBooksV1VolumesRecommendedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/books/v1/volumes/recommended/rate',
    postBooksV1VolumesRecommendedRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/useruploaded',
    getBooksV1VolumesUseruploadedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/:volumeId',
    getBooksV1VolumesVolumeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/:volumeId/associated',
    getBooksV1VolumesVolumeIdAssociatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId',
    getBooksV1VolumesVolumeIdLayersLayerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/annotations/:annotationId',
    getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/data',
    getBooksV1VolumesVolumeIdLayersLayerIdDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/data/:annotationDataId',
    getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/books/v1/volumes/:volumeId/layersummary',
    getBooksV1VolumesVolumeIdLayersummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/v1/volumes/:volumeId/layersummary/:summaryId',
    getBooksV1VolumesVolumeIdLayersummarySummaryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
