import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AddFirebaseRequestSchema = Schema.Struct({})
  .annotate({
    description: 'The request used to link a Google Cloud Storage bucket to a Firebase project.',
  })
  .annotate({ identifier: 'AddFirebaseRequest' })

export type AddFirebaseRequest = Schema.Schema.Type<typeof AddFirebaseRequestSchema>

export const BucketSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name of the bucket.' })),
})
  .annotate({ description: 'A storage bucket and its relation to a parent Firebase project.' })
  .annotate({ identifier: 'Bucket' })

export type Bucket = Schema.Schema.Type<typeof BucketSchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was created.' }),
    ),
    lastUpdateTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was last updated.' }),
    ),
    state: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The current state of the migration.' }),
    ),
  })
    .annotate({ description: 'Metadata for MigrateLocationDestructively LRO.' })
    .annotate({
      identifier: 'GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata',
    })

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata =
  Schema.Schema.Type<
    typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema
  >

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was created.' }),
    ),
    lastUpdateTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was last updated.' }),
    ),
    state: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The current state of the migration.' }),
    ),
  })
    .annotate({ description: 'Metadata for MigrateLocationDestructively LRO.' })
    .annotate({
      identifier: 'GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata',
    })

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata =
  Schema.Schema.Type<
    typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema
  >

export const ListBucketsResponseSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(BucketSchema).annotate({ description: 'The list of linked buckets.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'The response returned by `ListBuckets`.' })
  .annotate({ identifier: 'ListBucketsResponse' })

export type ListBucketsResponse = Schema.Schema.Type<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = Schema.Struct({})
  .annotate({
    description:
      'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
  })
  .annotate({ identifier: 'RemoveFirebaseRequest' })

export type RemoveFirebaseRequest = Schema.Schema.Type<typeof RemoveFirebaseRequestSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
