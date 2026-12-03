import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AnnotationSchema,
  AnnotationsSchema,
  AnnotationsSummarySchema,
  AnnotationsdataSchema,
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
  VolumeSchema,
  Volume2Schema,
  VolumeannotationSchema,
  VolumeannotationsSchema,
  VolumesSchema,
} from '../components'

export const booksHandler = new Hono()
  .post(
    '/books/v1/cloudloading/addBook',
    describeRoute({
      description: 'Add a user-upload volume and triggers processing.',
      operationId: 'books.cloudloading.addBook',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BooksCloudloadingResourceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['cloudloading'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'drive_document_id?': 'string',
        'mime_type?': 'string',
        'name?': 'string',
        'upload_client_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/cloudloading/deleteBook',
    describeRoute({
      description: 'Remove the book and its contents',
      operationId: 'books.cloudloading.deleteBook',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['cloudloading'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/cloudloading/updateBook',
    describeRoute({
      description: 'Updates a user-upload volume.',
      operationId: 'books.cloudloading.updateBook',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BooksCloudloadingResourceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['cloudloading'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', BooksCloudloadingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/dictionary/listOfflineMetadata',
    describeRoute({
      description: 'Returns a list of offline dictionary metadata available',
      operationId: 'books.dictionary.listOfflineMetadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['dictionary'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cpksver: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/familysharing/getFamilyInfo',
    describeRoute({
      description: 'Gets information regarding the family that the user is part of.',
      operationId: 'books.familysharing.getFamilyInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FamilyInfoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['familysharing'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/familysharing/share',
    describeRoute({
      description:
        "Initiates sharing of the content with the user's family. Empty response indicates success.",
      operationId: 'books.familysharing.share',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['familysharing'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'docId?': 'string',
        'source?': 'string',
        'volumeId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/familysharing/unshare',
    describeRoute({
      description:
        "Initiates revoking content that has already been shared with the user's family. Empty response indicates success.",
      operationId: 'books.familysharing.unshare',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['familysharing'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'docId?': 'string',
        'source?': 'string',
        'volumeId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/myconfig/getUserSettings',
    describeRoute({
      description: 'Gets the current settings for the user.',
      operationId: 'books.myconfig.getUserSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['myconfig'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'country?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/myconfig/releaseDownloadAccess',
    describeRoute({
      description: 'Release downloaded content access restriction.',
      operationId: 'books.myconfig.releaseDownloadAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DownloadAccessesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['myconfig'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cpksver: 'string',
        volumeIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/myconfig/requestAccess',
    describeRoute({
      description: 'Request concurrent and download access restrictions.',
      operationId: 'books.myconfig.requestAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestAccessDataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['myconfig'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/myconfig/syncVolumeLicenses',
    describeRoute({
      description:
        'Request downloaded content access for specified volumes on the My eBooks shelf.',
      operationId: 'books.myconfig.syncVolumeLicenses',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['myconfig'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cpksver: 'string',
        nonce: 'string',
        source: 'string',
        'features?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'FEATURES_UNDEFINED' | 'RENTALS'").array(),
        ),
        'includeNonComicsSeries?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'locale?': 'string',
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'volumeIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/myconfig/updateUserSettings',
    describeRoute({
      description:
        'Sets the settings for the user. If a sub-object is specified, it will overwrite the existing sub-object stored in the server. Unspecified sub-objects will retain the existing value.',
      operationId: 'books.myconfig.updateUserSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['myconfig'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', UsersettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/mylibrary/annotations',
    describeRoute({
      description: 'Retrieves a list of annotations, possibly filtered.',
      operationId: 'books.mylibrary.annotations.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnnotationsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'contentVersion?': 'string',
        'layerId?': 'string',
        'layerIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 40'),
        'pageToken?': 'string',
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': 'string',
        'updatedMax?': 'string',
        'updatedMin?': 'string',
        'volumeId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/mylibrary/annotations',
    describeRoute({
      description: 'Inserts a new annotation.',
      operationId: 'books.mylibrary.annotations.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnnotationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'annotationId?': 'string',
        'country?': 'string',
        'showOnlySummaryInResponse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'source?': 'string',
      }),
    ),
    validator('json', AnnotationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/mylibrary/annotations/summary',
    describeRoute({
      description: 'Gets the summary of specified layers.',
      operationId: 'books.mylibrary.annotations.summary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnnotationsSummarySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        layerIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        volumeId: 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/books/v1/mylibrary/annotations/:annotationId',
    describeRoute({
      description: 'Updates an existing annotation.',
      operationId: 'books.mylibrary.annotations.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnnotationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ annotationId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    validator('json', AnnotationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/books/v1/mylibrary/annotations/:annotationId',
    describeRoute({
      description: 'Deletes an annotation.',
      operationId: 'books.mylibrary.annotations.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ annotationId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/mylibrary/bookshelves',
    describeRoute({
      description: 'Retrieves a list of bookshelves belonging to the authenticated user.',
      operationId: 'books.mylibrary.bookshelves.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookshelvesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/mylibrary/bookshelves/:shelf',
    describeRoute({
      description:
        'Retrieves metadata for a specific bookshelf belonging to the authenticated user.',
      operationId: 'books.mylibrary.bookshelves.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookshelfSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/addVolume',
    describeRoute({
      description: 'Adds a volume to a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.addVolume',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        'reason?': "'REASON_UNDEFINED' | 'IOS_PREX' | 'IOS_SEARCH' | 'ONBOARDING'",
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/clearVolumes',
    describeRoute({
      description: 'Clears all volumes from a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.clearVolumes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/moveVolume',
    describeRoute({
      description: 'Moves a volume within a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.moveVolume',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        volumePosition: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/mylibrary/bookshelves/:shelf/removeVolume',
    describeRoute({
      description: 'Removes a volume from a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.removeVolume',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        volumeId: 'string',
        'reason?': "'REASON_UNDEFINED' | 'ONBOARDING'",
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/mylibrary/bookshelves/:shelf/volumes',
    describeRoute({
      description: 'Gets volume information for volumes on a bookshelf.',
      operationId: 'books.mylibrary.bookshelves.volumes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'country?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'projection?': "'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'",
        'q?': 'string',
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': 'string',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/mylibrary/readingpositions/:volumeId',
    describeRoute({
      description: 'Retrieves my reading position information for a volume.',
      operationId: 'books.mylibrary.readingpositions.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReadingPositionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ volumeId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'contentVersion?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/mylibrary/readingpositions/:volumeId/setPosition',
    describeRoute({
      description: 'Sets my reading position information for a volume.',
      operationId: 'books.mylibrary.readingpositions.setPosition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['mylibrary'],
    }),
    validator('param', type({ volumeId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        position: 'string',
        timestamp: 'string',
        'action?':
          "'ACTION_UNDEFINED' | 'bookmark' | 'chapter' | 'next-page' | 'prev-page' | 'scroll' | 'search'",
        'contentVersion?': 'string',
        'deviceCookie?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/notification/get',
    describeRoute({
      description: 'Returns notification details for a given notification id.',
      operationId: 'books.notification.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['notification'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        notification_id: 'string',
        'locale?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/onboarding/listCategories',
    describeRoute({
      description: 'List categories for onboarding experience.',
      operationId: 'books.onboarding.listCategories',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategorySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['onboarding'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/onboarding/listCategoryVolumes',
    describeRoute({
      description: 'List available volumes under categories for onboarding experience.',
      operationId: 'books.onboarding.listCategoryVolumes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(Volume2Schema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['onboarding'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'categoryId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/personalizedstream/get',
    describeRoute({
      description: 'Returns a stream of personalized book clusters',
      operationId: 'books.personalizedstream.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DiscoveryclustersSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['personalizedstream'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/promooffer/accept',
    describeRoute({
      description: 'Accepts the promo offer.',
      operationId: 'books.promooffer.accept',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['promooffer'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/promooffer/dismiss',
    describeRoute({
      description: 'Marks the promo offer as dismissed.',
      operationId: 'books.promooffer.dismiss',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['promooffer'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/promooffer/get',
    describeRoute({
      description: 'Returns a list of promo offers available to the user',
      operationId: 'books.promooffer.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OffersSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['promooffer'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/series/get',
    describeRoute({
      description: 'Returns Series metadata for the given series ids.',
      operationId: 'books.series.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeriesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['series'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        series_id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/series/membership/get',
    describeRoute({
      description: 'Returns Series membership data given the series id.',
      operationId: 'books.series.membership.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeriesmembershipSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['series'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        series_id: 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/users/:userId/bookshelves',
    describeRoute({
      description: 'Retrieves a list of public bookshelves for the specified user.',
      operationId: 'books.bookshelves.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookshelvesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['bookshelves'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/users/:userId/bookshelves/:shelf',
    describeRoute({
      description: 'Retrieves metadata for a specific bookshelf for the specified user.',
      operationId: 'books.bookshelves.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookshelfSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['bookshelves'],
    }),
    validator('param', type({ userId: 'string', shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/users/:userId/bookshelves/:shelf/volumes',
    describeRoute({
      description: 'Retrieves volumes in a specific bookshelf for the specified user.',
      operationId: 'books.bookshelves.volumes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['bookshelves'],
    }),
    validator('param', type({ userId: 'string', shelf: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': 'string',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes',
    describeRoute({
      description: 'Performs a book search.',
      operationId: 'books.volumes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['volumes'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 40'),
        'orderBy?': "'ORDER_BY_UNDEFINED' | 'newest' | 'relevance'",
        'partner?': 'string',
        'printType?': "'PRINT_TYPE_UNDEFINED' | 'ALL' | 'BOOKS' | 'MAGAZINES'",
        'projection?': "'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'",
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': 'string',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/mybooks',
    describeRoute({
      description: 'Return a list of books in My Library.',
      operationId: 'books.volumes.mybooks.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['volumes'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'acquireMethod?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ACQUIRE_METHOD_UNDEFINED' | 'FAMILY_SHARED' | 'PREORDERED' | 'PREVIOUSLY_RENTED' | 'PUBLIC_DOMAIN' | 'PURCHASED' | 'RENTED' | 'SAMPLE' | 'UPLOADED'",
          ).array(),
        ),
        'country?': 'string',
        'locale?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'processingState?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESSING_STATE_UNDEFINED' | 'COMPLETED_FAILED' | 'COMPLETED_SUCCESS' | 'RUNNING'",
          ).array(),
        ),
        'source?': 'string',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/recommended',
    describeRoute({
      description: 'Return a list of recommended books for the current user.',
      operationId: 'books.volumes.recommended.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['volumes'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/books/v1/volumes/recommended/rate',
    describeRoute({
      description: 'Rate a recommended book for the current user.',
      operationId: 'books.volumes.recommended.rate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BooksVolumesRecommendedRateResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['volumes'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        rating: "'RATING_UNDEFINED' | 'HAVE_IT' | 'NOT_INTERESTED'",
        volumeId: 'string',
        'locale?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/useruploaded',
    describeRoute({
      description: 'Return a list of books uploaded by the current user.',
      operationId: 'books.volumes.useruploaded.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['volumes'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 40'),
        'processingState?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESSING_STATE_UNDEFINED' | 'COMPLETED_FAILED' | 'COMPLETED_SUCCESS' | 'RUNNING'",
          ).array(),
        ),
        'source?': 'string',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'volumeId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId',
    describeRoute({
      description: 'Gets volume information for a single volume.',
      operationId: 'books.volumes.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['volumes'],
    }),
    validator('param', type({ volumeId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'country?': 'string',
        'includeNonComicsSeries?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partner?': 'string',
        'projection?': "'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'",
        'source?': 'string',
        'user_library_consistent_read?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId/associated',
    describeRoute({
      description: 'Return a list of associated books.',
      operationId: 'books.volumes.associated.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['volumes'],
    }),
    validator('param', type({ volumeId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'association?':
          "'ASSOCIATION_UNDEFINED' | 'end-of-sample' | 'end-of-volume' | 'related-for-play'",
        'locale?': 'string',
        'maxAllowedMaturityRating?':
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId',
    describeRoute({
      description: 'Gets the volume annotations for a volume and layer.',
      operationId: 'books.layers.volumeAnnotations.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeannotationsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['layers'],
    }),
    validator('param', type({ volumeId: 'string', layerId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        contentVersion: 'string',
        'endOffset?': 'string',
        'endPosition?': 'string',
        'locale?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'pageToken?': 'string',
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': 'string',
        'startOffset?': 'string',
        'startPosition?': 'string',
        'updatedMax?': 'string',
        'updatedMin?': 'string',
        'volumeAnnotationsVersion?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/annotations/:annotationId',
    describeRoute({
      description: 'Gets the volume annotation.',
      operationId: 'books.layers.volumeAnnotations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeannotationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['layers'],
    }),
    validator('param', type({ volumeId: 'string', layerId: 'string', annotationId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'locale?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/data',
    describeRoute({
      description: 'Gets the annotation data for a volume and layer.',
      operationId: 'books.layers.annotationData.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnnotationsdataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['layers'],
    }),
    validator('param', type({ volumeId: 'string', layerId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        contentVersion: 'string',
        'annotationDataId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'h?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'locale?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'pageToken?': 'string',
        'scale?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'source?': 'string',
        'updatedMax?': 'string',
        'updatedMin?': 'string',
        'w?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId/layers/:layerId/data/:annotationDataId',
    describeRoute({
      description: 'Gets the annotation data.',
      operationId: 'books.layers.annotationData.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DictionaryAnnotationdataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['layers'],
    }),
    validator('param', type({ volumeId: 'string', layerId: 'string', annotationDataId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        contentVersion: 'string',
        'allowWebDefinitions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'h?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'locale?': 'string',
        'scale?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'source?': 'string',
        'w?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId/layersummary',
    describeRoute({
      description: 'List the layer summaries for a volume.',
      operationId: 'books.layers.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LayersummariesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['layers'],
    }),
    validator('param', type({ volumeId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'contentVersion?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'pageToken?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/v1/volumes/:volumeId/layersummary/:summaryId',
    describeRoute({
      description: 'Gets the layer summary for a volume.',
      operationId: 'books.layers.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LayersummarySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/books'],
          Oauth2c: ['https://www.googleapis.com/auth/books'],
        },
      ],
      tags: ['layers'],
    }),
    validator('param', type({ volumeId: 'string', summaryId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'contentVersion?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
