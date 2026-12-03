import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddFirebaseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request used to link a Google Cloud Storage bucket to a Firebase project.'),
)

export type AddFirebaseRequest = v.InferOutput<typeof AddFirebaseRequestSchema>

export const BucketSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('Resource name of the bucket.')) })),
  v.description('A storage bucket and its relation to a parent Firebase project.'),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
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
  )

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata =
  v.InferOutput<
    typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema
  >

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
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
  )

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata =
  v.InferOutput<
    typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema
  >

export const ListBucketsResponseSchema = v.pipe(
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
)

export type ListBucketsResponse = v.InferOutput<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
  ),
)

export type RemoveFirebaseRequest = v.InferOutput<typeof RemoveFirebaseRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const postV1betaBucketAddFirebaseHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddFirebaseRequestSchema,
  response: BucketSchema,
})

export const postV1betaBucketRemoveFirebaseHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemoveFirebaseRequestSchema,
  response: EmptySchema,
})

export const getV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: BucketSchema,
})

export const getV1betaParentBucketsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListBucketsResponseSchema,
})
