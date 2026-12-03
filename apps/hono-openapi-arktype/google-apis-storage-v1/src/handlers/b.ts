import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AnywhereCacheSchema,
  AnywhereCachesSchema,
  BucketSchema,
  BucketAccessControlSchema,
  BucketAccessControlsSchema,
  BucketsSchema,
  BulkRestoreObjectsRequestSchema,
  ChannelSchema,
  ComposeRequestSchema,
  FolderSchema,
  FoldersSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  ManagedFolderSchema,
  ManagedFoldersSchema,
  NotificationSchema,
  NotificationsSchema,
  ObjectSchema,
  ObjectAccessControlSchema,
  ObjectAccessControlsSchema,
  ObjectsSchema,
  PolicySchema,
  RewriteResponseSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

export const bHandler = new Hono()
  .get(
    '/b',
    describeRoute({
      description: 'Retrieves a list of buckets for a given project.',
      operationId: 'storage.buckets.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        project: 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'pageToken?': 'string',
        'prefix?': 'string',
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b',
    describeRoute({
      description: 'Creates a new bucket.',
      operationId: 'storage.buckets.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        project: 'string',
        'enableObjectRetention?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'predefinedAcl?':
          "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
        'predefinedDefaultObjectAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    validator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket',
    describeRoute({
      description: 'Returns metadata for the specified bucket.',
      operationId: 'storage.buckets.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket',
    describeRoute({
      description:
        'Updates a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      operationId: 'storage.buckets.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'predefinedAcl?':
          "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
        'predefinedDefaultObjectAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    validator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket',
    describeRoute({
      description: 'Permanently deletes an empty bucket.',
      operationId: 'storage.buckets.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket',
    describeRoute({
      description:
        'Patches a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      operationId: 'storage.buckets.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'predefinedAcl?':
          "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
        'predefinedDefaultObjectAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    validator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl',
    describeRoute({
      description: 'Retrieves ACL entries on the specified bucket.',
      operationId: 'storage.bucketAccessControls.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketAccessControlsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/acl',
    describeRoute({
      description: 'Creates a new ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description: 'Returns the ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.bucketAccessControls.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description: 'Updates an ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.bucketAccessControls.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description: 'Patches an ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/anywhereCaches',
    describeRoute({
      description:
        'Returns a list of Anywhere Cache instances of the bucket matching the criteria.',
      operationId: 'storage.anywhereCaches.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnywhereCachesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['anywhereCaches'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches',
    describeRoute({
      description: 'Creates an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['anywhereCaches'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', AnywhereCacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    describeRoute({
      description: 'Returns the metadata of an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnywhereCacheSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['anywhereCaches'],
    }),
    validator('param', type({ bucket: 'string', anywhereCacheId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    describeRoute({
      description: 'Updates the config(ttl and admissionPolicy) of an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['anywhereCaches'],
    }),
    validator('param', type({ bucket: 'string', anywhereCacheId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', AnywhereCacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/disable',
    describeRoute({
      description: 'Disables an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.disable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnywhereCacheSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['anywhereCaches'],
    }),
    validator('param', type({ bucket: 'string', anywhereCacheId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/pause',
    describeRoute({
      description: 'Pauses an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.pause',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnywhereCacheSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['anywhereCaches'],
    }),
    validator('param', type({ bucket: 'string', anywhereCacheId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/resume',
    describeRoute({
      description: 'Resumes a paused or disabled Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.resume',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnywhereCacheSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['anywhereCaches'],
    }),
    validator('param', type({ bucket: 'string', anywhereCacheId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl',
    describeRoute({
      description: 'Retrieves default object ACL entries on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/defaultObjectAcl',
    describeRoute({
      description: 'Creates a new default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description:
        'Returns the default object ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description: 'Updates a default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description:
        'Permanently deletes the default object ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description: 'Patches a default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/folders',
    describeRoute({
      description:
        'Retrieves a list of folders matching the criteria. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FoldersSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['folders'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'delimiter?': 'string',
        'endOffset?': 'string',
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'pageToken?': 'string',
        'prefix?': 'string',
        'startOffset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/folders',
    describeRoute({
      description:
        'Creates a new folder. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FolderSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['folders'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/folders/:folder',
    describeRoute({
      description:
        'Returns metadata for the specified folder. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FolderSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['folders'],
    }),
    validator('param', type({ bucket: 'string', folder: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/folders/:folder',
    describeRoute({
      description:
        'Permanently deletes a folder. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['folders'],
    }),
    validator('param', type({ bucket: 'string', folder: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/folders/:sourceFolder/renameTo/folders/:destinationFolder',
    describeRoute({
      description:
        'Renames a source folder to a destination folder. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.rename',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['folders'],
    }),
    validator(
      'param',
      type({ bucket: 'string', sourceFolder: 'string', destinationFolder: 'string' }),
    ),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifSourceMetagenerationMatch?': 'string',
        'ifSourceMetagenerationNotMatch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam',
    describeRoute({
      description: 'Returns an IAM policy for the specified bucket.',
      operationId: 'storage.buckets.getIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'optionsRequestedPolicyVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/iam',
    describeRoute({
      description: 'Updates an IAM policy for the specified bucket.',
      operationId: 'storage.buckets.setIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam/testPermissions',
    describeRoute({
      description:
        'Tests a set of permissions on the given bucket to see which, if any, are held by the caller.',
      operationId: 'storage.buckets.testIamPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestIamPermissionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        permissions: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/lockRetentionPolicy',
    describeRoute({
      description: 'Locks retention policy on a bucket.',
      operationId: 'storage.buckets.lockRetentionPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        ifMetagenerationMatch: 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders',
    describeRoute({
      description: 'Lists managed folders in the given bucket.',
      operationId: 'storage.managedFolders.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedFoldersSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['managedFolders'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'pageToken?': 'string',
        'prefix?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/managedFolders',
    describeRoute({
      description: 'Creates a new managed folder.',
      operationId: 'storage.managedFolders.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedFolderSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['managedFolders'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', ManagedFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder',
    describeRoute({
      description: 'Returns metadata of the specified managed folder.',
      operationId: 'storage.managedFolders.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedFolderSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['managedFolders'],
    }),
    validator('param', type({ bucket: 'string', managedFolder: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/managedFolders/:managedFolder',
    describeRoute({
      description: 'Permanently deletes a managed folder.',
      operationId: 'storage.managedFolders.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['managedFolders'],
    }),
    validator('param', type({ bucket: 'string', managedFolder: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    describeRoute({
      description: 'Returns an IAM policy for the specified managed folder.',
      operationId: 'storage.managedFolders.getIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['managedFolders'],
    }),
    validator('param', type({ bucket: 'string', managedFolder: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'optionsRequestedPolicyVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    describeRoute({
      description: 'Updates an IAM policy for the specified managed folder.',
      operationId: 'storage.managedFolders.setIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['managedFolders'],
    }),
    validator('param', type({ bucket: 'string', managedFolder: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam/testPermissions',
    describeRoute({
      description:
        'Tests a set of permissions on the given managed folder to see which, if any, are held by the caller.',
      operationId: 'storage.managedFolders.testIamPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestIamPermissionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['managedFolders'],
    }),
    validator('param', type({ bucket: 'string', managedFolder: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        permissions: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs',
    describeRoute({
      description: 'Retrieves a list of notification subscriptions for a given bucket.',
      operationId: 'storage.notifications.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/notificationConfigs',
    describeRoute({
      description: 'Creates a notification subscription for a given bucket.',
      operationId: 'storage.notifications.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs/:notification',
    describeRoute({
      description: 'View a notification configuration.',
      operationId: 'storage.notifications.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator('param', type({ bucket: 'string', notification: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/notificationConfigs/:notification',
    describeRoute({
      description: 'Permanently deletes a notification subscription.',
      operationId: 'storage.notifications.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator('param', type({ bucket: 'string', notification: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o',
    describeRoute({
      description: 'Retrieves a list of objects matching the criteria.',
      operationId: 'storage.objects.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'delimiter?': 'string',
        'endOffset?': 'string',
        'includeFoldersAsPrefixes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeTrailingDelimiter?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'matchGlob?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'pageToken?': 'string',
        'prefix?': 'string',
        'projection?': "'full' | 'noAcl'",
        'softDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startOffset?': 'string',
        'userProject?': 'string',
        'versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o',
    describeRoute({
      description: 'Stores a new object and metadata.',
      operationId: 'storage.objects.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'contentEncoding?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'kmsKeyName?': 'string',
        'name?': 'string',
        'predefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/bulkRestore',
    describeRoute({
      description: 'Initiates a long-running bulk restore operation on the specified bucket.',
      operationId: 'storage.objects.bulkRestore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', BulkRestoreObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/watch',
    describeRoute({
      description: 'Watch for changes on all objects in a bucket.',
      operationId: 'storage.objects.watchAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'delimiter?': 'string',
        'endOffset?': 'string',
        'includeTrailingDelimiter?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'pageToken?': 'string',
        'prefix?': 'string',
        'projection?': "'full' | 'noAcl'",
        'startOffset?': 'string',
        'userProject?': 'string',
        'versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object',
    describeRoute({
      description: 'Retrieves an object or its metadata.',
      operationId: 'storage.objects.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'softDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object',
    describeRoute({
      description: "Updates an object's metadata.",
      operationId: 'storage.objects.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'overrideUnlockedRetention?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'predefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object',
    describeRoute({
      description:
        'Deletes an object and its metadata. Deletions are permanent if versioning is not enabled for the bucket, or if the generation parameter is used.',
      operationId: 'storage.objects.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object',
    describeRoute({
      description: "Patches an object's metadata.",
      operationId: 'storage.objects.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'overrideUnlockedRetention?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'predefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl',
    describeRoute({
      description: 'Retrieves ACL entries on the specified object.',
      operationId: 'storage.objectAccessControls.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/:object/acl',
    describeRoute({
      description: 'Creates a new ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description: 'Returns the ACL entry for the specified entity on the specified object.',
      operationId: 'storage.objectAccessControls.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', object: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description: 'Updates an ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', object: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified object.',
      operationId: 'storage.objectAccessControls.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', object: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description: 'Patches an ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAccessControlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator('param', type({ bucket: 'string', object: 'string', entity: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam',
    describeRoute({
      description: 'Returns an IAM policy for the specified object.',
      operationId: 'storage.objects.getIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/iam',
    describeRoute({
      description: 'Updates an IAM policy for the specified object.',
      operationId: 'storage.objects.setIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam/testPermissions',
    describeRoute({
      description:
        'Tests a set of permissions on the given object to see which, if any, are held by the caller.',
      operationId: 'storage.objects.testIamPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestIamPermissionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        permissions: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'generation?': 'string',
        'userProject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/:object/restore',
    describeRoute({
      description: 'Restores a soft-deleted object.',
      operationId: 'storage.objects.restore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ bucket: 'string', object: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'copySourceAcl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        generation: 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/operations',
    describeRoute({
      description: 'Lists operations that match the specified filter in the request.',
      operationId: 'storage.buckets.operations.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleLongrunningListOperationsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['operations'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'filter?': 'string',
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/operations/:operationId',
    describeRoute({
      description: 'Gets the latest state of a long-running operation.',
      operationId: 'storage.buckets.operations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['operations'],
    }),
    validator('param', type({ bucket: 'string', operationId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/operations/:operationId/cancel',
    describeRoute({
      description:
        'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed.',
      operationId: 'storage.buckets.operations.cancel',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['operations'],
    }),
    validator('param', type({ bucket: 'string', operationId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:destinationBucket/o/:destinationObject/compose',
    describeRoute({
      description: 'Concatenates a list of existing objects into a new object in the same bucket.',
      operationId: 'storage.objects.compose',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', type({ destinationBucket: 'string', destinationObject: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'destinationPredefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'ifGenerationMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'kmsKeyName?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ComposeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/copyTo/b/:destinationBucket/o/:destinationObject',
    describeRoute({
      description: 'Copies a source object to a destination object. Optionally overrides metadata.',
      operationId: 'storage.objects.copy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      type({
        sourceBucket: 'string',
        sourceObject: 'string',
        destinationBucket: 'string',
        destinationObject: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'destinationKmsKeyName?': 'string',
        'destinationPredefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'ifSourceGenerationMatch?': 'string',
        'ifSourceGenerationNotMatch?': 'string',
        'ifSourceMetagenerationMatch?': 'string',
        'ifSourceMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'sourceGeneration?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/rewriteTo/b/:destinationBucket/o/:destinationObject',
    describeRoute({
      description:
        'Rewrites a source object to a destination object. Optionally overrides metadata.',
      operationId: 'storage.objects.rewrite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RewriteResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      type({
        sourceBucket: 'string',
        sourceObject: 'string',
        destinationBucket: 'string',
        destinationObject: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        'destinationKmsKeyName?': 'string',
        'destinationPredefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'ifSourceGenerationMatch?': 'string',
        'ifSourceGenerationNotMatch?': 'string',
        'ifSourceMetagenerationMatch?': 'string',
        'ifSourceMetagenerationNotMatch?': 'string',
        'maxBytesRewrittenPerCall?': 'string',
        'projection?': "'full' | 'noAcl'",
        'rewriteToken?': 'string',
        'sourceGeneration?': 'string',
        'userProject?': 'string',
      }),
    ),
    validator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
