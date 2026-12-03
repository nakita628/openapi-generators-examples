import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        drive_document_id: z.string().exactOptional(),
        mime_type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        upload_client_token: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cpksver: z.string(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        docId: z.string().exactOptional(),
        source: z.string().exactOptional(),
        volumeId: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        docId: z.string().exactOptional(),
        source: z.string().exactOptional(),
        volumeId: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cpksver: z.string(),
        volumeIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        locale: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cpksver: z.string(),
        nonce: z.string(),
        source: z.string(),
        volumeId: z.string(),
        licenseTypes: z
          .enum(['LICENSE_TYPES_UNDEFINED', 'BOTH', 'CONCURRENT', 'DOWNLOAD'])
          .exactOptional(),
        locale: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cpksver: z.string(),
        nonce: z.string(),
        source: z.string(),
        features: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['FEATURES_UNDEFINED', 'RENTALS'])),
          )
          .exactOptional(),
        includeNonComicsSeries: z.stringbool().exactOptional(),
        locale: z.string().exactOptional(),
        showPreorders: z.stringbool().exactOptional(),
        volumeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string().exactOptional(),
        layerId: z.string().exactOptional(),
        layerIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(40),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        source: z.string().exactOptional(),
        updatedMax: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
        volumeId: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        annotationId: z.string().exactOptional(),
        country: z.string().exactOptional(),
        showOnlySummaryInResponse: z.stringbool().exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        layerIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        volumeId: z.string(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ annotationId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ annotationId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        reason: z
          .enum(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING'])
          .exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        volumePosition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        reason: z.enum(['REASON_UNDEFINED', 'ONBOARDING']).exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
        q: z.string().exactOptional(),
        showPreorders: z.stringbool().exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        position: z.string(),
        timestamp: z.string(),
        action: z
          .enum([
            'ACTION_UNDEFINED',
            'bookmark',
            'chapter',
            'next-page',
            'prev-page',
            'scroll',
            'search',
          ])
          .exactOptional(),
        contentVersion: z.string().exactOptional(),
        deviceCookie: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        notification_id: z.string(),
        locale: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        locale: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        categoryId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        locale: z.string().exactOptional(),
        maxAllowedMaturityRating: z
          .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxAllowedMaturityRating: z
          .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
          .exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        androidId: z.string().exactOptional(),
        device: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        model: z.string().exactOptional(),
        offerId: z.string().exactOptional(),
        product: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        volumeId: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        androidId: z.string().exactOptional(),
        device: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        model: z.string().exactOptional(),
        offerId: z.string().exactOptional(),
        product: z.string().exactOptional(),
        serial: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        androidId: z.string().exactOptional(),
        device: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        model: z.string().exactOptional(),
        product: z.string().exactOptional(),
        serial: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        series_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        series_id: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ userId: z.string(), shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ userId: z.string(), shelf: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        showPreorders: z.stringbool().exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        q: z.string(),
        download: z.enum(['DOWNLOAD_UNDEFINED', 'EPUB']).exactOptional(),
        filter: z
          .enum(['FILTER_UNDEFINED', 'ebooks', 'free-ebooks', 'full', 'paid-ebooks', 'partial'])
          .exactOptional(),
        langRestrict: z.string().exactOptional(),
        libraryRestrict: z
          .enum(['LIBRARY_RESTRICT_UNDEFINED', 'my-library', 'no-restrict'])
          .exactOptional(),
        maxAllowedMaturityRating: z
          .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(40),
          )
          .exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNDEFINED', 'newest', 'relevance']).exactOptional(),
        partner: z.string().exactOptional(),
        printType: z.enum(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES']).exactOptional(),
        projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
        showPreorders: z.stringbool().exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acquireMethod: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'ACQUIRE_METHOD_UNDEFINED',
                'FAMILY_SHARED',
                'PREORDERED',
                'PREVIOUSLY_RENTED',
                'PUBLIC_DOMAIN',
                'PURCHASED',
                'RENTED',
                'SAMPLE',
                'UPLOADED',
              ]),
            ),
          )
          .exactOptional(),
        country: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        processingState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxAllowedMaturityRating: z
          .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
          .exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        rating: z.enum(['RATING_UNDEFINED', 'HAVE_IT', 'NOT_INTERESTED']),
        volumeId: z.string(),
        locale: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(40),
          )
          .exactOptional(),
        processingState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        volumeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
        includeNonComicsSeries: z.stringbool().exactOptional(),
        partner: z.string().exactOptional(),
        projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
        source: z.string().exactOptional(),
        user_library_consistent_read: z.stringbool().exactOptional(),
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
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        association: z
          .enum(['ASSOCIATION_UNDEFINED', 'end-of-sample', 'end-of-volume', 'related-for-play'])
          .exactOptional(),
        locale: z.string().exactOptional(),
        maxAllowedMaturityRating: z
          .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
          .exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ volumeId: z.string(), layerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string(),
        endOffset: z.string().exactOptional(),
        endPosition: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        source: z.string().exactOptional(),
        startOffset: z.string().exactOptional(),
        startPosition: z.string().exactOptional(),
        updatedMax: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
        volumeAnnotationsVersion: z.string().exactOptional(),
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
    validator(
      'param',
      z.object({ volumeId: z.string(), layerId: z.string(), annotationId: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ volumeId: z.string(), layerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string(),
        annotationDataId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        h: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        updatedMax: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
        w: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator(
      'param',
      z.object({ volumeId: z.string(), layerId: z.string(), annotationDataId: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string(),
        allowWebDefinitions: z.stringbool().exactOptional(),
        h: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        locale: z.string().exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        w: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
    validator('param', z.object({ volumeId: z.string(), summaryId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
