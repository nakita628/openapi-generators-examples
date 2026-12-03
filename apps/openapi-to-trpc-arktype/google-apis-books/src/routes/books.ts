import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  DictionaryAnnotationdataSchema,
  DiscoveryclustersSchema,
  DownloadAccessesSchema,
  EmptySchema,
  FamilyInfoSchema,
  LayersummariesSchema,
  LayersummarySchema,
  MetadataSchema,
  NotificationSchema,
  OffersSchema,
  ReadingPositionSchema,
  RequestAccessDataSchema,
  SeriesSchema,
  SeriesmembershipSchema,
  UsersettingsSchema,
  Volume2Schema,
  VolumeSchema,
  VolumeannotationSchema,
  VolumeannotationsSchema,
  VolumesSchema,
} from '../components'

const t = initTRPC.create()

export const booksRouter = t.router({
  postBooksV1CloudloadingAddBook: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'drive_document_id?': 'string',
        'mime_type?': 'string',
        'name?': 'string',
        'upload_client_token?': 'string',
      }),
    )
    .output(BooksCloudloadingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingDeleteBook: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingUpdateBook: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'author?': 'string',
        'processingState?': 'string',
        'title?': 'string',
        'volumeId?': 'string',
      }),
    )
    .output(BooksCloudloadingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1DictionaryListOfflineMetadata: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cpksver: 'string',
      }),
    )
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1FamilysharingGetFamilyInfo: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    )
    .output(FamilyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingShare: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'docId?': 'string',
        'source?': 'string',
        'volumeId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingUnshare: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'docId?': 'string',
        'source?': 'string',
        'volumeId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MyconfigGetUserSettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'country?': 'string',
      }),
    )
    .output(UsersettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigReleaseDownloadAccess: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cpksver: 'string',
        volumeIds: 'string[]',
        'locale?': 'string',
        'source?': 'string',
      }),
    )
    .output(DownloadAccessesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigRequestAccess: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cpksver: 'string',
        nonce: 'string',
        source: 'string',
        volumeId: 'string',
        'licenseTypes?': "'LICENSE_TYPES_UNDEFINED' | 'BOTH' | 'CONCURRENT' | 'DOWNLOAD'",
        'locale?': 'string',
      }),
    )
    .output(RequestAccessDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigSyncVolumeLicenses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cpksver: 'string',
        nonce: 'string',
        source: 'string',
        'features?': type("'FEATURES_UNDEFINED' | 'RENTALS'").array(),
        'includeNonComicsSeries?': 'boolean',
        'locale?': 'string',
        'showPreorders?': 'boolean',
        'volumeIds?': 'string[]',
      }),
    )
    .output(VolumesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigUpdateUserSettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'kind?': type('string').describe('Resource type.'),
        'notesExport?': type({ 'folderName?': 'string', 'isEnabled?': 'boolean' }).describe(
          'User settings in sub-objects, each for different purposes.',
        ),
        'notification?': type({
          'matchMyInterests?': type({ 'opted_state?': 'string' }),
          'moreFromAuthors?': type({ 'opted_state?': 'string' }),
          'moreFromSeries?': type({ 'opted_state?': 'string' }),
          'priceDrop?': type({ 'opted_state?': 'string' }),
          'rewardExpirations?': type({ 'opted_state?': 'string' }),
        }),
      }),
    )
    .output(UsersettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryAnnotations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'contentVersion?': 'string',
        'layerId?': 'string',
        'layerIds?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 40',
        'pageToken?': 'string',
        'showDeleted?': 'boolean',
        'source?': 'string',
        'updatedMax?': 'string',
        'updatedMin?': 'string',
        'volumeId?': 'string',
      }),
    )
    .output(AnnotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'annotationId?': 'string',
        'country?': 'string',
        'showOnlySummaryInResponse?': 'boolean',
        'source?': 'string',
        'afterSelectedText?': type('string').describe(
          'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'beforeSelectedText?': type('string').describe(
          'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'clientVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation sent by client.',
          ),
          'contentVersion?': type('string').describe('Content version the client sent in.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation sent by client.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation sent by client.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation sent by client.',
          ),
        }).describe('Selection ranges sent from the client.'),
        'created?': type('string').describe('Timestamp for the created time of this annotation.'),
        'currentVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation for version above.',
          ),
          'contentVersion?': type('string').describe('Content version applicable to ranges below.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation for version above.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation for version above.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation for version above.',
          ),
        }).describe('Selection ranges for the most recent content version.'),
        'data?': type('string').describe('User-created data for this annotation.'),
        'deleted?': type('boolean').describe('Indicates that this annotation is deleted.'),
        'highlightStyle?': type('string').describe('The highlight style for this annotation.'),
        'id?': type('string').describe('Id of this annotation, in the form of a GUID.'),
        'kind?': type('string').describe('Resource type.'),
        'layerId?': type('string').describe('The layer this annotation is for.'),
        'layerSummary?': type({
          'allowedCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum allowed characters on this layer, especially for the "copy" layer.'),
          'limitType?': type('string').describe(
            'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
          ),
          'remainingCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Remaining allowed characters on this layer, especially for the "copy" layer.',
          ),
        }),
        'pageIds?': type('string[]').describe('Pages that this annotation spans.'),
        'selectedText?': type('string').describe('Excerpt from the volume.'),
        'selfLink?': type('string').describe('URL to this resource.'),
        'updated?': type('string').describe(
          'Timestamp for the last time this annotation was modified.',
        ),
        'volumeId?': type('string').describe('The volume that this annotation belongs to.'),
      }),
    )
    .output(AnnotationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotationsSummary: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        layerIds: 'string[]',
        volumeId: 'string',
        'source?': 'string',
      }),
    )
    .output(AnnotationsSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBooksV1MylibraryAnnotationsAnnotationId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        annotationId: 'string',
        'source?': 'string',
        'afterSelectedText?': type('string').describe(
          'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'beforeSelectedText?': type('string').describe(
          'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'clientVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation sent by client.',
          ),
          'contentVersion?': type('string').describe('Content version the client sent in.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation sent by client.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation sent by client.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation sent by client.',
          ),
        }).describe('Selection ranges sent from the client.'),
        'created?': type('string').describe('Timestamp for the created time of this annotation.'),
        'currentVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation for version above.',
          ),
          'contentVersion?': type('string').describe('Content version applicable to ranges below.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation for version above.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation for version above.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation for version above.',
          ),
        }).describe('Selection ranges for the most recent content version.'),
        'data?': type('string').describe('User-created data for this annotation.'),
        'deleted?': type('boolean').describe('Indicates that this annotation is deleted.'),
        'highlightStyle?': type('string').describe('The highlight style for this annotation.'),
        'id?': type('string').describe('Id of this annotation, in the form of a GUID.'),
        'kind?': type('string').describe('Resource type.'),
        'layerId?': type('string').describe('The layer this annotation is for.'),
        'layerSummary?': type({
          'allowedCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum allowed characters on this layer, especially for the "copy" layer.'),
          'limitType?': type('string').describe(
            'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
          ),
          'remainingCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Remaining allowed characters on this layer, especially for the "copy" layer.',
          ),
        }),
        'pageIds?': type('string[]').describe('Pages that this annotation spans.'),
        'selectedText?': type('string').describe('Excerpt from the volume.'),
        'selfLink?': type('string').describe('URL to this resource.'),
        'updated?': type('string').describe(
          'Timestamp for the last time this annotation was modified.',
        ),
        'volumeId?': type('string').describe('The volume that this annotation belongs to.'),
      }),
    )
    .output(AnnotationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBooksV1MylibraryAnnotationsAnnotationId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        annotationId: 'string',
        'source?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelves: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    )
    .output(BookshelvesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelf: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        shelf: 'string',
        'source?': 'string',
      }),
    )
    .output(BookshelfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfAddVolume: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        shelf: 'string',
        volumeId: 'string',
        'reason?': "'REASON_UNDEFINED' | 'IOS_PREX' | 'IOS_SEARCH' | 'ONBOARDING'",
        'source?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfClearVolumes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        shelf: 'string',
        'source?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfMoveVolume: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        shelf: 'string',
        volumeId: 'string',
        volumePosition: 'number.integer',
        'source?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfRemoveVolume: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        shelf: 'string',
        volumeId: 'string',
        'reason?': "'REASON_UNDEFINED' | 'ONBOARDING'",
        'source?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelfVolumes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        shelf: 'string',
        'country?': 'string',
        'maxResults?': 'number.integer >= 0',
        'projection?': "'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'",
        'q?': 'string',
        'showPreorders?': 'boolean',
        'source?': 'string',
        'startIndex?': 'number.integer >= 0',
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryReadingpositionsVolumeId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        'contentVersion?': 'string',
        'source?': 'string',
      }),
    )
    .output(ReadingPositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryReadingpositionsVolumeIdSetPosition: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        position: 'string',
        timestamp: 'string',
        'action?':
          "'ACTION_UNDEFINED' | 'bookmark' | 'chapter' | 'next-page' | 'prev-page' | 'scroll' | 'search'",
        'contentVersion?': 'string',
        'deviceCookie?': 'string',
        'source?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1NotificationGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        notification_id: 'string',
        'locale?': 'string',
        'source?': 'string',
      }),
    )
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategories: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
      }),
    )
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategoryVolumes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'categoryId?': 'string[]',
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(Volume2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PersonalizedstreamGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'source?': 'string',
      }),
    )
    .output(DiscoveryclustersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferAccept: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'androidId?': 'string',
        'device?': 'string',
        'manufacturer?': 'string',
        'model?': 'string',
        'offerId?': 'string',
        'product?': 'string',
        'serial?': 'string',
        'volumeId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferDismiss: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'androidId?': 'string',
        'device?': 'string',
        'manufacturer?': 'string',
        'model?': 'string',
        'offerId?': 'string',
        'product?': 'string',
        'serial?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PromoofferGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'androidId?': 'string',
        'device?': 'string',
        'manufacturer?': 'string',
        'model?': 'string',
        'product?': 'string',
        'serial?': 'string',
      }),
    )
    .output(OffersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        series_id: 'string[]',
      }),
    )
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesMembershipGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        series_id: 'string',
        'page_size?': 'number.integer',
        'page_token?': 'string',
      }),
    )
    .output(SeriesmembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelves: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'source?': 'string',
      }),
    )
    .output(BookshelvesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelf: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        shelf: 'string',
        'source?': 'string',
      }),
    )
    .output(BookshelfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelfVolumes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        shelf: 'string',
        'maxResults?': 'number.integer >= 0',
        'showPreorders?': 'boolean',
        'source?': 'string',
        'startIndex?': 'number.integer >= 0',
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1Volumes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        q: 'string',
        'download?': "'DOWNLOAD_UNDEFINED' | 'EPUB'",
        'filter?':
          "'FILTER_UNDEFINED' | 'ebooks' | 'free-ebooks' | 'full' | 'paid-ebooks' | 'partial'",
        'langRestrict?': 'string',
        'libraryRestrict?': "'LIBRARY_RESTRICT_UNDEFINED' | 'my-library' | 'no-restrict'",
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'maxResults?': 'number.integer >= 0 & number.integer <= 40',
        'orderBy?': "'ORDER_BY_UNDEFINED' | 'newest' | 'relevance'",
        'partner?': 'string',
        'printType?': "'PRINT_TYPE_UNDEFINED' | 'ALL' | 'BOOKS' | 'MAGAZINES'",
        'projection?': "'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'",
        'showPreorders?': 'boolean',
        'source?': 'string',
        'startIndex?': 'number.integer >= 0',
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesMybooks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'acquireMethod?': type(
          "'ACQUIRE_METHOD_UNDEFINED' | 'FAMILY_SHARED' | 'PREORDERED' | 'PREVIOUSLY_RENTED' | 'PUBLIC_DOMAIN' | 'PURCHASED' | 'RENTED' | 'SAMPLE' | 'UPLOADED'",
        ).array(),
        'country?': 'string',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'processingState?': type(
          "'PROCESSING_STATE_UNDEFINED' | 'COMPLETED_FAILED' | 'COMPLETED_SUCCESS' | 'RUNNING'",
        ).array(),
        'source?': 'string',
        'startIndex?': 'number.integer >= 0',
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesRecommended: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'source?': 'string',
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1VolumesRecommendedRate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        rating: "'RATING_UNDEFINED' | 'HAVE_IT' | 'NOT_INTERESTED'",
        volumeId: 'string',
        'locale?': 'string',
        'source?': 'string',
      }),
    )
    .output(BooksVolumesRecommendedRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesUseruploaded: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 40',
        'processingState?': type(
          "'PROCESSING_STATE_UNDEFINED' | 'COMPLETED_FAILED' | 'COMPLETED_SUCCESS' | 'RUNNING'",
        ).array(),
        'source?': 'string',
        'startIndex?': 'number.integer >= 0',
        'volumeId?': 'string[]',
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        'country?': 'string',
        'includeNonComicsSeries?': 'boolean',
        'partner?': 'string',
        'projection?': "'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'",
        'source?': 'string',
        'user_library_consistent_read?': 'boolean',
      }),
    )
    .output(VolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdAssociated: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        'association?':
          "'ASSOCIATION_UNDEFINED' | 'end-of-sample' | 'end-of-volume' | 'related-for-play'",
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'source?': 'string',
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        layerId: 'string',
        contentVersion: 'string',
        'endOffset?': 'string',
        'endPosition?': 'string',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 200',
        'pageToken?': 'string',
        'showDeleted?': 'boolean',
        'source?': 'string',
        'startOffset?': 'string',
        'startPosition?': 'string',
        'updatedMax?': 'string',
        'updatedMin?': 'string',
        'volumeAnnotationsVersion?': 'string',
      }),
    )
    .output(VolumeannotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        layerId: 'string',
        annotationId: 'string',
        'locale?': 'string',
        'source?': 'string',
      }),
    )
    .output(VolumeannotationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdData: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        layerId: 'string',
        contentVersion: 'string',
        'annotationDataId?': 'string[]',
        'h?': 'number.integer',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 200',
        'pageToken?': 'string',
        'scale?': 'number.integer >= 0',
        'source?': 'string',
        'updatedMax?': 'string',
        'updatedMin?': 'string',
        'w?': 'number.integer',
      }),
    )
    .output(AnnotationsdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        layerId: 'string',
        annotationDataId: 'string',
        contentVersion: 'string',
        'allowWebDefinitions?': 'boolean',
        'h?': 'number.integer',
        'locale?': 'string',
        'scale?': 'number.integer >= 0',
        'source?': 'string',
        'w?': 'number.integer',
      }),
    )
    .output(DictionaryAnnotationdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummary: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        'contentVersion?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 200',
        'pageToken?': 'string',
        'source?': 'string',
      }),
    )
    .output(LayersummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummarySummaryId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        summaryId: 'string',
        'contentVersion?': 'string',
        'source?': 'string',
      }),
    )
    .output(LayersummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
