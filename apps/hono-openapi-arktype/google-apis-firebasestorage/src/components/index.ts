import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddFirebaseRequestSchema = type({})
  .describe('The request used to link a Google Cloud Storage bucket to a Firebase project.')
  .configure({ ref: 'AddFirebaseRequest' })

export type AddFirebaseRequest = typeof AddFirebaseRequestSchema.infer

export const BucketSchema = type({
  'name?': type('string').describe('Resource name of the bucket.'),
})
  .describe('A storage bucket and its relation to a parent Firebase project.')
  .configure({ ref: 'Bucket' })

export type Bucket = typeof BucketSchema.infer

export const EmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'Empty' })

export type Empty = typeof EmptySchema.infer

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  type({
    'createTime?': type('string').describe('The time the LRO was created.'),
    'lastUpdateTime?': type('string').describe('The time the LRO was last updated.'),
    'state?': type(
      "'STATE_UNSPECIFIED' | 'PENDING' | 'CREATING_TEMP_BUCKET' | 'TRANSFERRING_TO_TEMP' | 'DELETING_SOURCE_BUCKET' | 'CREATING_DESTINATION_BUCKET' | 'TRANSFERRING_TO_DESTINATION' | 'DELETING_TEMP_BUCKET' | 'SUCCEEDED' | 'FAILED' | 'ROLLING_BACK' | 'ROLLED_BACK'",
    ).describe('The current state of the migration.'),
  })
    .describe('Metadata for MigrateLocationDestructively LRO.')
    .configure({
      ref: 'GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata',
    })

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata =
  typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema.infer

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  type({
    'createTime?': type('string').describe('The time the LRO was created.'),
    'lastUpdateTime?': type('string').describe('The time the LRO was last updated.'),
    'state?': type(
      "'STATE_UNSPECIFIED' | 'PENDING' | 'CREATING_TEMP_BUCKET' | 'TRANSFERRING_TO_TEMP' | 'DELETING_SOURCE_BUCKET' | 'CREATING_DESTINATION_BUCKET' | 'TRANSFERRING_TO_DESTINATION' | 'DELETING_TEMP_BUCKET' | 'SUCCEEDED' | 'FAILED' | 'ROLLING_BACK' | 'ROLLED_BACK'",
    ).describe('The current state of the migration.'),
  })
    .describe('Metadata for MigrateLocationDestructively LRO.')
    .configure({
      ref: 'GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata',
    })

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata =
  typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema.infer

export const ListBucketsResponseSchema = type({
  'buckets?': type(BucketSchema).array().describe('The list of linked buckets.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('The response returned by `ListBuckets`.')
  .configure({ ref: 'ListBucketsResponse' })

export type ListBucketsResponse = typeof ListBucketsResponseSchema.infer

export const RemoveFirebaseRequestSchema = type({})
  .describe('The request used to unlink a Google Cloud Storage bucket from a Firebase project.')
  .configure({ ref: 'RemoveFirebaseRequest' })

export type RemoveFirebaseRequest = typeof RemoveFirebaseRequestSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
