import { Elysia } from 'elysia'
import {
  AnnotationSchema,
  AnnotationsSchema,
  AnnotationsSummarySchema,
  AnnotationsdataSchema,
  BooksAnnotationsRangeSchema,
  BooksCloudloadingResourceSchema,
  BooksVolumesRecommendedRateResponseSchema,
  BookshelfSchema,
  BookshelvesSchema,
  CategorySchema,
  ConcurrentAccessRestrictionSchema,
  DictionaryAnnotationdataSchema,
  DictlayerdataSchema,
  DiscoveryclustersSchema,
  DownloadAccessRestrictionSchema,
  DownloadAccessesSchema,
  EmptySchema,
  FamilyInfoSchema,
  GeoAnnotationdataSchema,
  GeolayerdataSchema,
  LayersummariesSchema,
  LayersummarySchema,
  MetadataSchema,
  NotificationSchema,
  OffersSchema,
  ReadingPositionSchema,
  RequestAccessDataSchema,
  ReviewSchema,
  SeriesSchema,
  SeriesmembershipSchema,
  UsersettingsSchema,
  VolumeSchema,
  Volume2Schema,
  VolumeannotationSchema,
  VolumeannotationsSchema,
  VolumesSchema,
  VolumeseriesinfoSchema,
} from '../../components/schemas'
import { BooksModel } from './model'

export const books = new Elysia()
  .model({
    Annotation: AnnotationSchema,
    Annotations: AnnotationsSchema,
    AnnotationsSummary: AnnotationsSummarySchema,
    Annotationsdata: AnnotationsdataSchema,
    BooksAnnotationsRange: BooksAnnotationsRangeSchema,
    BooksCloudloadingResource: BooksCloudloadingResourceSchema,
    BooksVolumesRecommendedRateResponse: BooksVolumesRecommendedRateResponseSchema,
    Bookshelf: BookshelfSchema,
    Bookshelves: BookshelvesSchema,
    Category: CategorySchema,
    ConcurrentAccessRestriction: ConcurrentAccessRestrictionSchema,
    DictionaryAnnotationdata: DictionaryAnnotationdataSchema,
    Dictlayerdata: DictlayerdataSchema,
    Discoveryclusters: DiscoveryclustersSchema,
    DownloadAccessRestriction: DownloadAccessRestrictionSchema,
    DownloadAccesses: DownloadAccessesSchema,
    Empty: EmptySchema,
    FamilyInfo: FamilyInfoSchema,
    GeoAnnotationdata: GeoAnnotationdataSchema,
    Geolayerdata: GeolayerdataSchema,
    Layersummaries: LayersummariesSchema,
    Layersummary: LayersummarySchema,
    Metadata: MetadataSchema,
    Notification: NotificationSchema,
    Offers: OffersSchema,
    ReadingPosition: ReadingPositionSchema,
    RequestAccessData: RequestAccessDataSchema,
    Review: ReviewSchema,
    Series: SeriesSchema,
    Seriesmembership: SeriesmembershipSchema,
    Usersettings: UsersettingsSchema,
    Volume: VolumeSchema,
    Volume2: Volume2Schema,
    Volumeannotation: VolumeannotationSchema,
    Volumeannotations: VolumeannotationsSchema,
    Volumes: VolumesSchema,
    Volumeseriesinfo: VolumeseriesinfoSchema,
  })
  .post('/books/v1/cloudloading/addBook', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksCloudloadingAddBookQuery,
    response: { 200: 'BooksCloudloadingResource' },
    detail: {
      tags: ['cloudloading'],
      description: 'Add a user-upload volume and triggers processing.',
      operationId: 'books.cloudloading.addBook',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/cloudloading/deleteBook', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksCloudloadingDeleteBookQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['cloudloading'],
      description: 'Remove the book and its contents',
      operationId: 'books.cloudloading.deleteBook',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/cloudloading/updateBook', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksCloudloadingUpdateBookQuery,
    body: 'BooksCloudloadingResource',
    response: { 200: 'BooksCloudloadingResource' },
    detail: {
      tags: ['cloudloading'],
      description: 'Updates a user-upload volume.',
      operationId: 'books.cloudloading.updateBook',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/dictionary/listOfflineMetadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksDictionaryListOfflineMetadataQuery,
    response: { 200: 'Metadata' },
    detail: {
      tags: ['dictionary'],
      description: 'Returns a list of offline dictionary metadata available',
      operationId: 'books.dictionary.listOfflineMetadata',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/familysharing/getFamilyInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksFamilysharingGetFamilyInfoQuery,
    response: { 200: 'FamilyInfo' },
    detail: {
      tags: ['familysharing'],
      description: 'Gets information regarding the family that the user is part of.',
      operationId: 'books.familysharing.getFamilyInfo',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/familysharing/share', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksFamilysharingShareQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['familysharing'],
      description:
        "Initiates sharing of the content with the user's family. Empty response indicates success.",
      operationId: 'books.familysharing.share',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/familysharing/unshare', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksFamilysharingUnshareQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['familysharing'],
      description:
        "Initiates revoking content that has already been shared with the user's family. Empty response indicates success.",
      operationId: 'books.familysharing.unshare',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/myconfig/getUserSettings', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMyconfigGetUserSettingsQuery,
    response: { 200: 'Usersettings' },
    detail: {
      tags: ['myconfig'],
      description: 'Gets the current settings for the user.',
      operationId: 'books.myconfig.getUserSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/myconfig/releaseDownloadAccess', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMyconfigReleaseDownloadAccessQuery,
    response: { 200: 'DownloadAccesses' },
    detail: {
      tags: ['myconfig'],
      description: 'Release downloaded content access restriction.',
      operationId: 'books.myconfig.releaseDownloadAccess',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/myconfig/requestAccess', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMyconfigRequestAccessQuery,
    response: { 200: 'RequestAccessData' },
    detail: {
      tags: ['myconfig'],
      description: 'Request concurrent and download access restrictions.',
      operationId: 'books.myconfig.requestAccess',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/myconfig/syncVolumeLicenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMyconfigSyncVolumeLicensesQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['myconfig'],
      description:
        'Request downloaded content access for specified volumes on the My eBooks shelf.',
      operationId: 'books.myconfig.syncVolumeLicenses',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/myconfig/updateUserSettings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMyconfigUpdateUserSettingsQuery,
    body: 'Usersettings',
    response: { 200: 'Usersettings' },
    detail: {
      tags: ['myconfig'],
      description:
        'Sets the settings for the user. If a sub-object is specified, it will overwrite the existing sub-object stored in the server. Unspecified sub-objects will retain the existing value.',
      operationId: 'books.myconfig.updateUserSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/mylibrary/annotations', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMylibraryAnnotationsListQuery,
    response: { 200: 'Annotations' },
    detail: {
      tags: ['mylibrary'],
      description: 'Retrieves a list of annotations, possibly filtered.',
      operationId: 'books.mylibrary.annotations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/mylibrary/annotations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMylibraryAnnotationsInsertQuery,
    body: 'Annotation',
    response: { 200: 'Annotation' },
    detail: {
      tags: ['mylibrary'],
      description: 'Inserts a new annotation.',
      operationId: 'books.mylibrary.annotations.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/mylibrary/annotations/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMylibraryAnnotationsSummaryQuery,
    response: { 200: 'AnnotationsSummary' },
    detail: {
      tags: ['mylibrary'],
      description: 'Gets the summary of specified layers.',
      operationId: 'books.mylibrary.annotations.summary',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .put('/books/v1/mylibrary/annotations/:annotationId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryAnnotationsUpdateParams,
    query: BooksModel.booksMylibraryAnnotationsUpdateQuery,
    body: 'Annotation',
    response: { 200: 'Annotation' },
    detail: {
      tags: ['mylibrary'],
      description: 'Updates an existing annotation.',
      operationId: 'books.mylibrary.annotations.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .delete('/books/v1/mylibrary/annotations/:annotationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryAnnotationsDeleteParams,
    query: BooksModel.booksMylibraryAnnotationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['mylibrary'],
      description: 'Deletes an annotation.',
      operationId: 'books.mylibrary.annotations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/mylibrary/bookshelves', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksMylibraryBookshelvesListQuery,
    response: { 200: 'Bookshelves' },
    detail: {
      tags: ['mylibrary'],
      description: 'Retrieves a list of bookshelves belonging to the authenticated user.',
      operationId: 'books.mylibrary.bookshelves.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/mylibrary/bookshelves/:shelf', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryBookshelvesGetParams,
    query: BooksModel.booksMylibraryBookshelvesGetQuery,
    response: { 200: 'Bookshelf' },
    detail: {
      tags: ['mylibrary'],
      description:
        'Retrieves metadata for a specific bookshelf belonging to the authenticated user.',
      operationId: 'books.mylibrary.bookshelves.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/mylibrary/bookshelves/:shelf/addVolume', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryBookshelvesAddVolumeParams,
    query: BooksModel.booksMylibraryBookshelvesAddVolumeQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['mylibrary'],
      description: 'Adds a volume to a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.addVolume',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/mylibrary/bookshelves/:shelf/clearVolumes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryBookshelvesClearVolumesParams,
    query: BooksModel.booksMylibraryBookshelvesClearVolumesQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['mylibrary'],
      description: 'Clears all volumes from a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.clearVolumes',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/mylibrary/bookshelves/:shelf/moveVolume', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryBookshelvesMoveVolumeParams,
    query: BooksModel.booksMylibraryBookshelvesMoveVolumeQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['mylibrary'],
      description: 'Moves a volume within a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.moveVolume',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/mylibrary/bookshelves/:shelf/removeVolume', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryBookshelvesRemoveVolumeParams,
    query: BooksModel.booksMylibraryBookshelvesRemoveVolumeQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['mylibrary'],
      description: 'Removes a volume from a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.removeVolume',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/mylibrary/bookshelves/:shelf/volumes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryBookshelvesVolumesListParams,
    query: BooksModel.booksMylibraryBookshelvesVolumesListQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['mylibrary'],
      description: 'Gets volume information for volumes on a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.volumes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/mylibrary/readingpositions/:volumeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryReadingpositionsGetParams,
    query: BooksModel.booksMylibraryReadingpositionsGetQuery,
    response: { 200: 'ReadingPosition' },
    detail: {
      tags: ['mylibrary'],
      description: 'Retrieves my reading position information for a volume.',
      operationId: 'books.mylibrary.readingpositions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/mylibrary/readingpositions/:volumeId/setPosition', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksMylibraryReadingpositionsSetPositionParams,
    query: BooksModel.booksMylibraryReadingpositionsSetPositionQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['mylibrary'],
      description: 'Sets my reading position information for a volume.',
      operationId: 'books.mylibrary.readingpositions.setPosition',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/notification/get', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksNotificationGetQuery,
    response: { 200: 'Notification' },
    detail: {
      tags: ['notification'],
      description: 'Returns notification details for a given notification id.',
      operationId: 'books.notification.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/onboarding/listCategories', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksOnboardingListCategoriesQuery,
    response: { 200: 'Category' },
    detail: {
      tags: ['onboarding'],
      description: 'List categories for onboarding experience.',
      operationId: 'books.onboarding.listCategories',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/onboarding/listCategoryVolumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksOnboardingListCategoryVolumesQuery,
    response: { 200: 'Volume2' },
    detail: {
      tags: ['onboarding'],
      description: 'List available volumes under categories for onboarding experience.',
      operationId: 'books.onboarding.listCategoryVolumes',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/personalizedstream/get', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksPersonalizedstreamGetQuery,
    response: { 200: 'Discoveryclusters' },
    detail: {
      tags: ['personalizedstream'],
      description: 'Returns a stream of personalized book clusters',
      operationId: 'books.personalizedstream.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/promooffer/accept', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksPromoofferAcceptQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['promooffer'],
      description: 'Accepts the promo offer.',
      operationId: 'books.promooffer.accept',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/promooffer/dismiss', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksPromoofferDismissQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['promooffer'],
      description: 'Marks the promo offer as dismissed.',
      operationId: 'books.promooffer.dismiss',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/promooffer/get', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksPromoofferGetQuery,
    response: { 200: 'Offers' },
    detail: {
      tags: ['promooffer'],
      description: 'Returns a list of promo offers available to the user',
      operationId: 'books.promooffer.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/series/get', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksSeriesGetQuery,
    response: { 200: 'Series' },
    detail: {
      tags: ['series'],
      description: 'Returns Series metadata for the given series ids.',
      operationId: 'books.series.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/series/membership/get', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksSeriesMembershipGetQuery,
    response: { 200: 'Seriesmembership' },
    detail: {
      tags: ['series'],
      description: 'Returns Series membership data given the series id.',
      operationId: 'books.series.membership.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/users/:userId/bookshelves', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksBookshelvesListParams,
    query: BooksModel.booksBookshelvesListQuery,
    response: { 200: 'Bookshelves' },
    detail: {
      tags: ['bookshelves'],
      description: 'Retrieves a list of public bookshelves for the specified user.',
      operationId: 'books.bookshelves.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/users/:userId/bookshelves/:shelf', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksBookshelvesGetParams,
    query: BooksModel.booksBookshelvesGetQuery,
    response: { 200: 'Bookshelf' },
    detail: {
      tags: ['bookshelves'],
      description: 'Retrieves metadata for a specific bookshelf for the specified user.',
      operationId: 'books.bookshelves.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/users/:userId/bookshelves/:shelf/volumes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksBookshelvesVolumesListParams,
    query: BooksModel.booksBookshelvesVolumesListQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['bookshelves'],
      description: 'Retrieves volumes in a specific bookshelf for the specified user.',
      operationId: 'books.bookshelves.volumes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksVolumesListQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['volumes'],
      description: 'Performs a book search.',
      operationId: 'books.volumes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes/mybooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksVolumesMybooksListQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['volumes'],
      description: 'Return a list of books in My Library.',
      operationId: 'books.volumes.mybooks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes/recommended', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksVolumesRecommendedListQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['volumes'],
      description: 'Return a list of recommended books for the current user.',
      operationId: 'books.volumes.recommended.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .post('/books/v1/volumes/recommended/rate', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksVolumesRecommendedRateQuery,
    response: { 200: 'BooksVolumesRecommendedRateResponse' },
    detail: {
      tags: ['volumes'],
      description: 'Rate a recommended book for the current user.',
      operationId: 'books.volumes.recommended.rate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes/useruploaded', ({ query }) => { throw new Error('Not implemented') }, {
    query: BooksModel.booksVolumesUseruploadedListQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['volumes'],
      description: 'Return a list of books uploaded by the current user.',
      operationId: 'books.volumes.useruploaded.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes/:volumeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksVolumesGetParams,
    query: BooksModel.booksVolumesGetQuery,
    response: { 200: 'Volume' },
    detail: {
      tags: ['volumes'],
      description: 'Gets volume information for a single volume.',
      operationId: 'books.volumes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes/:volumeId/associated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksVolumesAssociatedListParams,
    query: BooksModel.booksVolumesAssociatedListQuery,
    response: { 200: 'Volumes' },
    detail: {
      tags: ['volumes'],
      description: 'Return a list of associated books.',
      operationId: 'books.volumes.associated.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes/:volumeId/layers/:layerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksLayersVolumeAnnotationsListParams,
    query: BooksModel.booksLayersVolumeAnnotationsListQuery,
    response: { 200: 'Volumeannotations' },
    detail: {
      tags: ['layers'],
      description: 'Gets the volume annotations for a volume and layer.',
      operationId: 'books.layers.volumeAnnotations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/annotations/:annotationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: BooksModel.booksLayersVolumeAnnotationsGetParams,
      query: BooksModel.booksLayersVolumeAnnotationsGetQuery,
      response: { 200: 'Volumeannotation' },
      detail: {
        tags: ['layers'],
        description: 'Gets the volume annotation.',
        operationId: 'books.layers.volumeAnnotations.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/books'],
            Oauth2c: ['https://www.googleapis.com/auth/books'],
          },
        ],
      },
    },
  )
  .get('/books/v1/volumes/:volumeId/layers/:layerId/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksLayersAnnotationDataListParams,
    query: BooksModel.booksLayersAnnotationDataListQuery,
    response: { 200: 'Annotationsdata' },
    detail: {
      tags: ['layers'],
      description: 'Gets the annotation data for a volume and layer.',
      operationId: 'books.layers.annotationData.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/data/:annotationDataId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: BooksModel.booksLayersAnnotationDataGetParams,
      query: BooksModel.booksLayersAnnotationDataGetQuery,
      response: { 200: 'DictionaryAnnotationdata' },
      detail: {
        tags: ['layers'],
        description: 'Gets the annotation data.',
        operationId: 'books.layers.annotationData.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/books'],
            Oauth2c: ['https://www.googleapis.com/auth/books'],
          },
        ],
      },
    },
  )
  .get('/books/v1/volumes/:volumeId/layersummary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksLayersListParams,
    query: BooksModel.booksLayersListQuery,
    response: { 200: 'Layersummaries' },
    detail: {
      tags: ['layers'],
      description: 'List the layer summaries for a volume.',
      operationId: 'books.layers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
  .get('/books/v1/volumes/:volumeId/layersummary/:summaryId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.booksLayersGetParams,
    query: BooksModel.booksLayersGetQuery,
    response: { 200: 'Layersummary' },
    detail: {
      tags: ['layers'],
      description: 'Gets the layer summary for a volume.',
      operationId: 'books.layers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
    },
  })
