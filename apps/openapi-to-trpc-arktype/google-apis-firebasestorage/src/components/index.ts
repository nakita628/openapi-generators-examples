import { type } from 'arktype'

export const AddFirebaseRequestSchema = type({}).describe(
  'The request used to link a Google Cloud Storage bucket to a Firebase project.',
)

export type AddFirebaseRequestSchema = typeof AddFirebaseRequestSchema.infer

export const BucketSchema = type({
  'name?': type('string').describe('Resource name of the bucket.'),
}).describe('A storage bucket and its relation to a parent Firebase project.')

export type BucketSchema = typeof BucketSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type EmptySchema = typeof EmptySchema.infer

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  type({
    'createTime?': type('string').describe('The time the LRO was created.'),
    'lastUpdateTime?': type('string').describe('The time the LRO was last updated.'),
    'state?': type(
      "'STATE_UNSPECIFIED' | 'PENDING' | 'CREATING_TEMP_BUCKET' | 'TRANSFERRING_TO_TEMP' | 'DELETING_SOURCE_BUCKET' | 'CREATING_DESTINATION_BUCKET' | 'TRANSFERRING_TO_DESTINATION' | 'DELETING_TEMP_BUCKET' | 'SUCCEEDED' | 'FAILED' | 'ROLLING_BACK' | 'ROLLED_BACK'",
    ).describe('The current state of the migration.'),
  }).describe('Metadata for MigrateLocationDestructively LRO.')

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema.infer

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  type({
    'createTime?': type('string').describe('The time the LRO was created.'),
    'lastUpdateTime?': type('string').describe('The time the LRO was last updated.'),
    'state?': type(
      "'STATE_UNSPECIFIED' | 'PENDING' | 'CREATING_TEMP_BUCKET' | 'TRANSFERRING_TO_TEMP' | 'DELETING_SOURCE_BUCKET' | 'CREATING_DESTINATION_BUCKET' | 'TRANSFERRING_TO_DESTINATION' | 'DELETING_TEMP_BUCKET' | 'SUCCEEDED' | 'FAILED' | 'ROLLING_BACK' | 'ROLLED_BACK'",
    ).describe('The current state of the migration.'),
  }).describe('Metadata for MigrateLocationDestructively LRO.')

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema.infer

export const ListBucketsResponseSchema = type({
  'buckets?': type(BucketSchema).array().describe('The list of linked buckets.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('The response returned by `ListBuckets`.')

export type ListBucketsResponseSchema = typeof ListBucketsResponseSchema.infer

export const RemoveFirebaseRequestSchema = type({}).describe(
  'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
)

export type RemoveFirebaseRequestSchema = typeof RemoveFirebaseRequestSchema.infer
