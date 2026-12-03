import { t } from 'elysia'

export const AddFirebaseRequestSchema = t.Object(
  {},
  { description: 'The request used to link a Google Cloud Storage bucket to a Firebase project.' },
)

export const BucketSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Resource name of the bucket.' })) },
  { description: 'A storage bucket and its relation to a parent Firebase project.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  t.Object(
    {
      createTime: t.Optional(t.String({ description: 'The time the LRO was created.' })),
      lastUpdateTime: t.Optional(t.String({ description: 'The time the LRO was last updated.' })),
      state: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The current state of the migration.', default: undefined },
        ),
      ),
    },
    { description: 'Metadata for MigrateLocationDestructively LRO.' },
  )

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  t.Object(
    {
      createTime: t.Optional(t.String({ description: 'The time the LRO was created.' })),
      lastUpdateTime: t.Optional(t.String({ description: 'The time the LRO was last updated.' })),
      state: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The current state of the migration.', default: undefined },
        ),
      ),
    },
    { description: 'Metadata for MigrateLocationDestructively LRO.' },
  )

export const ListBucketsResponseSchema = t.Object(
  {
    buckets: t.Optional(t.Array(BucketSchema, { description: 'The list of linked buckets.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'The response returned by `ListBuckets`.' },
)

export const RemoveFirebaseRequestSchema = t.Object(
  {},
  {
    description:
      'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
  },
)
