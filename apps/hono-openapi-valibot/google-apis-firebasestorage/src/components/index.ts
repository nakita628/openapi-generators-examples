import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AddFirebaseRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request used to link a Google Cloud Storage bucket to a Firebase project.'),
  ),
  v.metadata({ ref: 'AddFirebaseRequest' }),
)

export type AddFirebaseRequest = v.InferOutput<typeof AddFirebaseRequestSchema>

export const BucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ name: v.pipe(v.string(), v.description('Resource name of the bucket.')) }),
    ),
    v.description('A storage bucket and its relation to a parent Firebase project.'),
  ),
  v.metadata({ ref: 'Bucket' }),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          createTime: v.pipe(v.string(), v.description('The time the LRO was created.')),
          lastUpdateTime: v.pipe(v.string(), v.description('The time the LRO was last updated.')),
          state: v.pipe(
            v.picklist([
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
            ]),
            v.description('The current state of the migration.'),
          ),
        }),
      ),
      v.description('Metadata for MigrateLocationDestructively LRO.'),
    ),
    v.metadata({
      ref: 'GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata',
    }),
  )

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata =
  v.InferOutput<
    typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema
  >

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          createTime: v.pipe(v.string(), v.description('The time the LRO was created.')),
          lastUpdateTime: v.pipe(v.string(), v.description('The time the LRO was last updated.')),
          state: v.pipe(
            v.picklist([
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
            ]),
            v.description('The current state of the migration.'),
          ),
        }),
      ),
      v.description('Metadata for MigrateLocationDestructively LRO.'),
    ),
    v.metadata({
      ref: 'GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata',
    }),
  )

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata =
  v.InferOutput<
    typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema
  >

export const ListBucketsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buckets: v.pipe(v.array(BucketSchema), v.description('The list of linked buckets.')),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
      }),
    ),
    v.description('The response returned by `ListBuckets`.'),
  ),
  v.metadata({ ref: 'ListBucketsResponse' }),
)

export type ListBucketsResponse = v.InferOutput<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
    ),
  ),
  v.metadata({ ref: 'RemoveFirebaseRequest' }),
)

export type RemoveFirebaseRequest = v.InferOutput<typeof RemoveFirebaseRequestSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
