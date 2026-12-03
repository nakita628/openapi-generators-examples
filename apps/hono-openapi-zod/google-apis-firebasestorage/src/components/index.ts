import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddFirebaseRequestSchema = z
  .object({})
  .meta({
    description: 'The request used to link a Google Cloud Storage bucket to a Firebase project.',
  })
  .meta({ ref: 'AddFirebaseRequest' })

export type AddFirebaseRequest = z.infer<typeof AddFirebaseRequestSchema>

export const BucketSchema = z
  .object({
    name: z.string().meta({ description: 'Resource name of the bucket.' }).exactOptional(),
  })
  .meta({ description: 'A storage bucket and its relation to a parent Firebase project.' })
  .meta({ ref: 'Bucket' })

export type Bucket = z.infer<typeof BucketSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .meta({ ref: 'Empty' })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'The time the LRO was created.' }).exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({ description: 'The time the LRO was last updated.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'CREATING_TEMP_BUCKET',
        'TRANSFERRING_TO_TEMP',
        'DELETING_SOURCE_BUCKET',
        'CREATING_DESTINATION_BUCKET',
        'TRANSFERRING_TO_DESTINATION',
        'DELETING_TEMP_BUCKET',
        'SUCCEEDED',
        'FAILED',
        'ROLLING_BACK',
        'ROLLED_BACK',
      ])
      .meta({ description: 'The current state of the migration.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for MigrateLocationDestructively LRO.' })
  .meta({ ref: 'GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata' })

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata = z.infer<
  typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema
>

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'The time the LRO was created.' }).exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({ description: 'The time the LRO was last updated.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'CREATING_TEMP_BUCKET',
        'TRANSFERRING_TO_TEMP',
        'DELETING_SOURCE_BUCKET',
        'CREATING_DESTINATION_BUCKET',
        'TRANSFERRING_TO_DESTINATION',
        'DELETING_TEMP_BUCKET',
        'SUCCEEDED',
        'FAILED',
        'ROLLING_BACK',
        'ROLLED_BACK',
      ])
      .meta({ description: 'The current state of the migration.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for MigrateLocationDestructively LRO.' })
  .meta({ ref: 'GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata' })

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata = z.infer<
  typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema
>

export const ListBucketsResponseSchema = z
  .object({
    buckets: z
      .array(BucketSchema)
      .meta({ description: 'The list of linked buckets.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response returned by `ListBuckets`.' })
  .meta({ ref: 'ListBucketsResponse' })

export type ListBucketsResponse = z.infer<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = z
  .object({})
  .meta({
    description:
      'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
  })
  .meta({ ref: 'RemoveFirebaseRequest' })

export type RemoveFirebaseRequest = z.infer<typeof RemoveFirebaseRequestSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
