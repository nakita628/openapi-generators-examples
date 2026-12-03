import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AddFirebaseRequestSchema = Type.Object(
  {},
  {
    ref: 'AddFirebaseRequest',
    description: 'The request used to link a Google Cloud Storage bucket to a Firebase project.',
  },
)

export type AddFirebaseRequest = Static<typeof AddFirebaseRequestSchema>

export const BucketSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Resource name of the bucket.' })) },
  { ref: 'Bucket', description: 'A storage bucket and its relation to a parent Firebase project.' },
)

export type Bucket = Static<typeof BucketSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  Type.Object(
    {
      createTime: Type.Optional(Type.String({ description: 'The time the LRO was created.' })),
      lastUpdateTime: Type.Optional(
        Type.String({ description: 'The time the LRO was last updated.' }),
      ),
      state: Type.Optional(
        Type.Union(
          [
            Type.Literal('STATE_UNSPECIFIED'),
            Type.Literal('PENDING'),
            Type.Literal('CREATING_TEMP_BUCKET'),
            Type.Literal('TRANSFERRING_TO_TEMP'),
            Type.Literal('DELETING_SOURCE_BUCKET'),
            Type.Literal('CREATING_DESTINATION_BUCKET'),
            Type.Literal('TRANSFERRING_TO_DESTINATION'),
            Type.Literal('DELETING_TEMP_BUCKET'),
            Type.Literal('SUCCEEDED'),
            Type.Literal('FAILED'),
            Type.Literal('ROLLING_BACK'),
            Type.Literal('ROLLED_BACK'),
          ],
          { description: 'The current state of the migration.' },
        ),
      ),
    },
    {
      ref: 'GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata',
      description: 'Metadata for MigrateLocationDestructively LRO.',
    },
  )

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadata = Static<
  typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema
>

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  Type.Object(
    {
      createTime: Type.Optional(Type.String({ description: 'The time the LRO was created.' })),
      lastUpdateTime: Type.Optional(
        Type.String({ description: 'The time the LRO was last updated.' }),
      ),
      state: Type.Optional(
        Type.Union(
          [
            Type.Literal('STATE_UNSPECIFIED'),
            Type.Literal('PENDING'),
            Type.Literal('CREATING_TEMP_BUCKET'),
            Type.Literal('TRANSFERRING_TO_TEMP'),
            Type.Literal('DELETING_SOURCE_BUCKET'),
            Type.Literal('CREATING_DESTINATION_BUCKET'),
            Type.Literal('TRANSFERRING_TO_DESTINATION'),
            Type.Literal('DELETING_TEMP_BUCKET'),
            Type.Literal('SUCCEEDED'),
            Type.Literal('FAILED'),
            Type.Literal('ROLLING_BACK'),
            Type.Literal('ROLLED_BACK'),
          ],
          { description: 'The current state of the migration.' },
        ),
      ),
    },
    {
      ref: 'GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata',
      description: 'Metadata for MigrateLocationDestructively LRO.',
    },
  )

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadata = Static<
  typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema
>

export const ListBucketsResponseSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Array(BucketSchema, { description: 'The list of linked buckets.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListBucketsResponse', description: 'The response returned by `ListBuckets`.' },
)

export type ListBucketsResponse = Static<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = Type.Object(
  {},
  {
    ref: 'RemoveFirebaseRequest',
    description:
      'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
  },
)

export type RemoveFirebaseRequest = Static<typeof RemoveFirebaseRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
