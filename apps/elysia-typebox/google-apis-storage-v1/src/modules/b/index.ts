import { Elysia, t } from 'elysia'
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
  ExprSchema,
  FolderSchema,
  FoldersSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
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
} from '../../components/schemas'
import { BModel } from './model'

export const b = new Elysia()
  .model({
    AnywhereCache: AnywhereCacheSchema,
    AnywhereCaches: AnywhereCachesSchema,
    Bucket: BucketSchema,
    BucketAccessControl: BucketAccessControlSchema,
    BucketAccessControls: BucketAccessControlsSchema,
    Buckets: BucketsSchema,
    BulkRestoreObjectsRequest: BulkRestoreObjectsRequestSchema,
    Channel: ChannelSchema,
    ComposeRequest: ComposeRequestSchema,
    Expr: ExprSchema,
    Folder: FolderSchema,
    Folders: FoldersSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    ManagedFolder: ManagedFolderSchema,
    ManagedFolders: ManagedFoldersSchema,
    Notification: NotificationSchema,
    Notifications: NotificationsSchema,
    Object: ObjectSchema,
    ObjectAccessControl: ObjectAccessControlSchema,
    ObjectAccessControls: ObjectAccessControlsSchema,
    Objects: ObjectsSchema,
    Policy: PolicySchema,
    RewriteResponse: RewriteResponseSchema,
    TestIamPermissionsResponse: TestIamPermissionsResponseSchema,
  })
  .get('/b', ({ query }) => { throw new Error('Not implemented') }, {
    query: BModel.storageBucketsListQuery,
    response: { 200: 'Buckets' },
    detail: {
      tags: ['buckets'],
      description: 'Retrieves a list of buckets for a given project.',
      operationId: 'storage.buckets.list',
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
    },
  })
  .post('/b', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BModel.storageBucketsInsertQuery,
    body: 'Bucket',
    response: { 200: 'Bucket' },
    detail: {
      tags: ['buckets'],
      description: 'Creates a new bucket.',
      operationId: 'storage.buckets.insert',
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
    },
  })
  .get('/b/:destinationBucket', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsGetParams,
    query: BModel.storageBucketsGetQuery,
    response: { 200: 'Bucket' },
    detail: {
      tags: ['buckets'],
      description: 'Returns metadata for the specified bucket.',
      operationId: 'storage.buckets.get',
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
    },
  })
  .put('/b/:destinationBucket', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsUpdateParams,
    query: BModel.storageBucketsUpdateQuery,
    body: 'Bucket',
    response: { 200: 'Bucket' },
    detail: {
      tags: ['buckets'],
      description:
        'Updates a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      operationId: 'storage.buckets.update',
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
    },
  })
  .delete('/b/:destinationBucket', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsDeleteParams,
    query: BModel.storageBucketsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['buckets'],
      description: 'Permanently deletes an empty bucket.',
      operationId: 'storage.buckets.delete',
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
    },
  })
  .patch('/b/:destinationBucket', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsPatchParams,
    query: BModel.storageBucketsPatchQuery,
    body: 'Bucket',
    response: { 200: 'Bucket' },
    detail: {
      tags: ['buckets'],
      description:
        'Patches a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      operationId: 'storage.buckets.patch',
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
    },
  })
  .get('/b/:destinationBucket/acl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketAccessControlsListParams,
    query: BModel.storageBucketAccessControlsListQuery,
    response: { 200: 'BucketAccessControls' },
    detail: {
      tags: ['bucketAccessControls'],
      description: 'Retrieves ACL entries on the specified bucket.',
      operationId: 'storage.bucketAccessControls.list',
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
    },
  })
  .post('/b/:destinationBucket/acl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketAccessControlsInsertParams,
    query: BModel.storageBucketAccessControlsInsertQuery,
    body: 'BucketAccessControl',
    response: { 200: 'BucketAccessControl' },
    detail: {
      tags: ['bucketAccessControls'],
      description: 'Creates a new ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.insert',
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
    },
  })
  .get('/b/:destinationBucket/acl/:entity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketAccessControlsGetParams,
    query: BModel.storageBucketAccessControlsGetQuery,
    response: { 200: 'BucketAccessControl' },
    detail: {
      tags: ['bucketAccessControls'],
      description: 'Returns the ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.bucketAccessControls.get',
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
    },
  })
  .put('/b/:destinationBucket/acl/:entity', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketAccessControlsUpdateParams,
    query: BModel.storageBucketAccessControlsUpdateQuery,
    body: 'BucketAccessControl',
    response: { 200: 'BucketAccessControl' },
    detail: {
      tags: ['bucketAccessControls'],
      description: 'Updates an ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.update',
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
    },
  })
  .delete('/b/:destinationBucket/acl/:entity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketAccessControlsDeleteParams,
    query: BModel.storageBucketAccessControlsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bucketAccessControls'],
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.bucketAccessControls.delete',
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
    },
  })
  .patch('/b/:destinationBucket/acl/:entity', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketAccessControlsPatchParams,
    query: BModel.storageBucketAccessControlsPatchQuery,
    body: 'BucketAccessControl',
    response: { 200: 'BucketAccessControl' },
    detail: {
      tags: ['bucketAccessControls'],
      description: 'Patches an ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.patch',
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
    },
  })
  .get('/b/:destinationBucket/anywhereCaches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageAnywhereCachesListParams,
    query: BModel.storageAnywhereCachesListQuery,
    response: { 200: 'AnywhereCaches' },
    detail: {
      tags: ['anywhereCaches'],
      description:
        'Returns a list of Anywhere Cache instances of the bucket matching the criteria.',
      operationId: 'storage.anywhereCaches.list',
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
    },
  })
  .post('/b/:destinationBucket/anywhereCaches', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageAnywhereCachesInsertParams,
    query: BModel.storageAnywhereCachesInsertQuery,
    body: 'AnywhereCache',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['anywhereCaches'],
      description: 'Creates an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.insert',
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
    },
  })
  .get('/b/:destinationBucket/anywhereCaches/:anywhereCacheId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageAnywhereCachesGetParams,
    query: BModel.storageAnywhereCachesGetQuery,
    response: { 200: 'AnywhereCache' },
    detail: {
      tags: ['anywhereCaches'],
      description: 'Returns the metadata of an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.get',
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
    },
  })
  .patch('/b/:destinationBucket/anywhereCaches/:anywhereCacheId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageAnywhereCachesUpdateParams,
    query: BModel.storageAnywhereCachesUpdateQuery,
    body: 'AnywhereCache',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['anywhereCaches'],
      description: 'Updates the config(ttl and admissionPolicy) of an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.update',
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
    },
  })
  .post(
    '/b/:destinationBucket/anywhereCaches/:anywhereCacheId/disable',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: BModel.storageAnywhereCachesDisableParams,
      query: BModel.storageAnywhereCachesDisableQuery,
      response: { 200: 'AnywhereCache' },
      detail: {
        tags: ['anywhereCaches'],
        description: 'Disables an Anywhere Cache instance.',
        operationId: 'storage.anywhereCaches.disable',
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
      },
    },
  )
  .post('/b/:destinationBucket/anywhereCaches/:anywhereCacheId/pause', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageAnywhereCachesPauseParams,
    query: BModel.storageAnywhereCachesPauseQuery,
    response: { 200: 'AnywhereCache' },
    detail: {
      tags: ['anywhereCaches'],
      description: 'Pauses an Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.pause',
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
    },
  })
  .post('/b/:destinationBucket/anywhereCaches/:anywhereCacheId/resume', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageAnywhereCachesResumeParams,
    query: BModel.storageAnywhereCachesResumeQuery,
    response: { 200: 'AnywhereCache' },
    detail: {
      tags: ['anywhereCaches'],
      description: 'Resumes a paused or disabled Anywhere Cache instance.',
      operationId: 'storage.anywhereCaches.resume',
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
    },
  })
  .get('/b/:destinationBucket/defaultObjectAcl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageDefaultObjectAccessControlsListParams,
    query: BModel.storageDefaultObjectAccessControlsListQuery,
    response: { 200: 'ObjectAccessControls' },
    detail: {
      tags: ['defaultObjectAccessControls'],
      description: 'Retrieves default object ACL entries on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.list',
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
    },
  })
  .post('/b/:destinationBucket/defaultObjectAcl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageDefaultObjectAccessControlsInsertParams,
    query: BModel.storageDefaultObjectAccessControlsInsertQuery,
    body: 'ObjectAccessControl',
    response: { 200: 'ObjectAccessControl' },
    detail: {
      tags: ['defaultObjectAccessControls'],
      description: 'Creates a new default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.insert',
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
    },
  })
  .get('/b/:destinationBucket/defaultObjectAcl/:entity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageDefaultObjectAccessControlsGetParams,
    query: BModel.storageDefaultObjectAccessControlsGetQuery,
    response: { 200: 'ObjectAccessControl' },
    detail: {
      tags: ['defaultObjectAccessControls'],
      description:
        'Returns the default object ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.get',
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
    },
  })
  .put('/b/:destinationBucket/defaultObjectAcl/:entity', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageDefaultObjectAccessControlsUpdateParams,
    query: BModel.storageDefaultObjectAccessControlsUpdateQuery,
    body: 'ObjectAccessControl',
    response: { 200: 'ObjectAccessControl' },
    detail: {
      tags: ['defaultObjectAccessControls'],
      description: 'Updates a default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.update',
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
    },
  })
  .delete('/b/:destinationBucket/defaultObjectAcl/:entity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageDefaultObjectAccessControlsDeleteParams,
    query: BModel.storageDefaultObjectAccessControlsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['defaultObjectAccessControls'],
      description:
        'Permanently deletes the default object ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.delete',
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
    },
  })
  .patch('/b/:destinationBucket/defaultObjectAcl/:entity', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageDefaultObjectAccessControlsPatchParams,
    query: BModel.storageDefaultObjectAccessControlsPatchQuery,
    body: 'ObjectAccessControl',
    response: { 200: 'ObjectAccessControl' },
    detail: {
      tags: ['defaultObjectAccessControls'],
      description: 'Patches a default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.patch',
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
    },
  })
  .get('/b/:destinationBucket/folders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageFoldersListParams,
    query: BModel.storageFoldersListQuery,
    response: { 200: 'Folders' },
    detail: {
      tags: ['folders'],
      description:
        'Retrieves a list of folders matching the criteria. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.list',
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
    },
  })
  .post('/b/:destinationBucket/folders', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageFoldersInsertParams,
    query: BModel.storageFoldersInsertQuery,
    body: 'Folder',
    response: { 200: 'Folder' },
    detail: {
      tags: ['folders'],
      description:
        'Creates a new folder. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.insert',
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
    },
  })
  .get('/b/:destinationBucket/folders/:sourceFolder', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageFoldersGetParams,
    query: BModel.storageFoldersGetQuery,
    response: { 200: 'Folder' },
    detail: {
      tags: ['folders'],
      description:
        'Returns metadata for the specified folder. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.get',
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
    },
  })
  .delete('/b/:destinationBucket/folders/:sourceFolder', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageFoldersDeleteParams,
    query: BModel.storageFoldersDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['folders'],
      description:
        'Permanently deletes a folder. Only applicable to buckets with hierarchical namespace enabled.',
      operationId: 'storage.folders.delete',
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
    },
  })
  .post(
    '/b/:destinationBucket/folders/:sourceFolder/renameTo/folders/:destinationFolder',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: BModel.storageFoldersRenameParams,
      query: BModel.storageFoldersRenameQuery,
      response: { 200: 'GoogleLongrunningOperation' },
      detail: {
        tags: ['folders'],
        description:
          'Renames a source folder to a destination folder. Only applicable to buckets with hierarchical namespace enabled.',
        operationId: 'storage.folders.rename',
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
      },
    },
  )
  .get('/b/:destinationBucket/iam', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsGetIamPolicyParams,
    query: BModel.storageBucketsGetIamPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['buckets'],
      description: 'Returns an IAM policy for the specified bucket.',
      operationId: 'storage.buckets.getIamPolicy',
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
    },
  })
  .put('/b/:destinationBucket/iam', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsSetIamPolicyParams,
    query: BModel.storageBucketsSetIamPolicyQuery,
    body: 'Policy',
    response: { 200: 'Policy' },
    detail: {
      tags: ['buckets'],
      description: 'Updates an IAM policy for the specified bucket.',
      operationId: 'storage.buckets.setIamPolicy',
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
    },
  })
  .get('/b/:destinationBucket/iam/testPermissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsTestIamPermissionsParams,
    query: BModel.storageBucketsTestIamPermissionsQuery,
    response: { 200: 'TestIamPermissionsResponse' },
    detail: {
      tags: ['buckets'],
      description:
        'Tests a set of permissions on the given bucket to see which, if any, are held by the caller.',
      operationId: 'storage.buckets.testIamPermissions',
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
    },
  })
  .post('/b/:destinationBucket/lockRetentionPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsLockRetentionPolicyParams,
    query: BModel.storageBucketsLockRetentionPolicyQuery,
    response: { 200: 'Bucket' },
    detail: {
      tags: ['buckets'],
      description: 'Locks retention policy on a bucket.',
      operationId: 'storage.buckets.lockRetentionPolicy',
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
    },
  })
  .get('/b/:destinationBucket/managedFolders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageManagedFoldersListParams,
    query: BModel.storageManagedFoldersListQuery,
    response: { 200: 'ManagedFolders' },
    detail: {
      tags: ['managedFolders'],
      description: 'Lists managed folders in the given bucket.',
      operationId: 'storage.managedFolders.list',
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
    },
  })
  .post('/b/:destinationBucket/managedFolders', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageManagedFoldersInsertParams,
    query: BModel.storageManagedFoldersInsertQuery,
    body: 'ManagedFolder',
    response: { 200: 'ManagedFolder' },
    detail: {
      tags: ['managedFolders'],
      description: 'Creates a new managed folder.',
      operationId: 'storage.managedFolders.insert',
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
    },
  })
  .get('/b/:destinationBucket/managedFolders/:managedFolder', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageManagedFoldersGetParams,
    query: BModel.storageManagedFoldersGetQuery,
    response: { 200: 'ManagedFolder' },
    detail: {
      tags: ['managedFolders'],
      description: 'Returns metadata of the specified managed folder.',
      operationId: 'storage.managedFolders.get',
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
    },
  })
  .delete('/b/:destinationBucket/managedFolders/:managedFolder', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageManagedFoldersDeleteParams,
    query: BModel.storageManagedFoldersDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['managedFolders'],
      description: 'Permanently deletes a managed folder.',
      operationId: 'storage.managedFolders.delete',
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
    },
  })
  .get('/b/:destinationBucket/managedFolders/:managedFolder/iam', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageManagedFoldersGetIamPolicyParams,
    query: BModel.storageManagedFoldersGetIamPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['managedFolders'],
      description: 'Returns an IAM policy for the specified managed folder.',
      operationId: 'storage.managedFolders.getIamPolicy',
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
    },
  })
  .put('/b/:destinationBucket/managedFolders/:managedFolder/iam', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageManagedFoldersSetIamPolicyParams,
    query: BModel.storageManagedFoldersSetIamPolicyQuery,
    body: 'Policy',
    response: { 200: 'Policy' },
    detail: {
      tags: ['managedFolders'],
      description: 'Updates an IAM policy for the specified managed folder.',
      operationId: 'storage.managedFolders.setIamPolicy',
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
    },
  })
  .get(
    '/b/:destinationBucket/managedFolders/:managedFolder/iam/testPermissions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: BModel.storageManagedFoldersTestIamPermissionsParams,
      query: BModel.storageManagedFoldersTestIamPermissionsQuery,
      response: { 200: 'TestIamPermissionsResponse' },
      detail: {
        tags: ['managedFolders'],
        description:
          'Tests a set of permissions on the given managed folder to see which, if any, are held by the caller.',
        operationId: 'storage.managedFolders.testIamPermissions',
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
      },
    },
  )
  .get('/b/:destinationBucket/notificationConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageNotificationsListParams,
    query: BModel.storageNotificationsListQuery,
    response: { 200: 'Notifications' },
    detail: {
      tags: ['notifications'],
      description: 'Retrieves a list of notification subscriptions for a given bucket.',
      operationId: 'storage.notifications.list',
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
    },
  })
  .post('/b/:destinationBucket/notificationConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageNotificationsInsertParams,
    query: BModel.storageNotificationsInsertQuery,
    body: 'Notification',
    response: { 200: 'Notification' },
    detail: {
      tags: ['notifications'],
      description: 'Creates a notification subscription for a given bucket.',
      operationId: 'storage.notifications.insert',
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
    },
  })
  .get('/b/:destinationBucket/notificationConfigs/:notification', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageNotificationsGetParams,
    query: BModel.storageNotificationsGetQuery,
    response: { 200: 'Notification' },
    detail: {
      tags: ['notifications'],
      description: 'View a notification configuration.',
      operationId: 'storage.notifications.get',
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
    },
  })
  .delete('/b/:destinationBucket/notificationConfigs/:notification', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageNotificationsDeleteParams,
    query: BModel.storageNotificationsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['notifications'],
      description: 'Permanently deletes a notification subscription.',
      operationId: 'storage.notifications.delete',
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
    },
  })
  .get('/b/:destinationBucket/o', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsListParams,
    query: BModel.storageObjectsListQuery,
    response: { 200: 'Objects' },
    detail: {
      tags: ['objects'],
      description: 'Retrieves a list of objects matching the criteria.',
      operationId: 'storage.objects.list',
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
    },
  })
  .post('/b/:destinationBucket/o', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsInsertParams,
    query: BModel.storageObjectsInsertQuery,
    body: 'Object',
    response: { 200: 'Object' },
    detail: {
      tags: ['objects'],
      description: 'Stores a new object and metadata.',
      operationId: 'storage.objects.insert',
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
    },
  })
  .post('/b/:destinationBucket/o/bulkRestore', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsBulkRestoreParams,
    query: BModel.storageObjectsBulkRestoreQuery,
    body: 'BulkRestoreObjectsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['objects'],
      description: 'Initiates a long-running bulk restore operation on the specified bucket.',
      operationId: 'storage.objects.bulkRestore',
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
    },
  })
  .post('/b/:destinationBucket/o/watch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsWatchAllParams,
    query: BModel.storageObjectsWatchAllQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['objects'],
      description: 'Watch for changes on all objects in a bucket.',
      operationId: 'storage.objects.watchAll',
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
    },
  })
  .get('/b/:destinationBucket/o/:destinationObject', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsGetParams,
    query: BModel.storageObjectsGetQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['objects'],
      description: 'Retrieves an object or its metadata.',
      operationId: 'storage.objects.get',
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
    },
  })
  .put('/b/:destinationBucket/o/:destinationObject', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsUpdateParams,
    query: BModel.storageObjectsUpdateQuery,
    body: 'Object',
    response: { 200: 'Object' },
    detail: {
      tags: ['objects'],
      description: "Updates an object's metadata.",
      operationId: 'storage.objects.update',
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
    },
  })
  .delete('/b/:destinationBucket/o/:destinationObject', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsDeleteParams,
    query: BModel.storageObjectsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['objects'],
      description:
        'Deletes an object and its metadata. Deletions are permanent if versioning is not enabled for the bucket, or if the generation parameter is used.',
      operationId: 'storage.objects.delete',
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
    },
  })
  .patch('/b/:destinationBucket/o/:destinationObject', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsPatchParams,
    query: BModel.storageObjectsPatchQuery,
    body: 'Object',
    response: { 200: 'Object' },
    detail: {
      tags: ['objects'],
      description: "Patches an object's metadata.",
      operationId: 'storage.objects.patch',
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
    },
  })
  .get('/b/:destinationBucket/o/:destinationObject/acl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectAccessControlsListParams,
    query: BModel.storageObjectAccessControlsListQuery,
    response: { 200: 'ObjectAccessControls' },
    detail: {
      tags: ['objectAccessControls'],
      description: 'Retrieves ACL entries on the specified object.',
      operationId: 'storage.objectAccessControls.list',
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
    },
  })
  .post('/b/:destinationBucket/o/:destinationObject/acl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectAccessControlsInsertParams,
    query: BModel.storageObjectAccessControlsInsertQuery,
    body: 'ObjectAccessControl',
    response: { 200: 'ObjectAccessControl' },
    detail: {
      tags: ['objectAccessControls'],
      description: 'Creates a new ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.insert',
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
    },
  })
  .get('/b/:destinationBucket/o/:destinationObject/acl/:entity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectAccessControlsGetParams,
    query: BModel.storageObjectAccessControlsGetQuery,
    response: { 200: 'ObjectAccessControl' },
    detail: {
      tags: ['objectAccessControls'],
      description: 'Returns the ACL entry for the specified entity on the specified object.',
      operationId: 'storage.objectAccessControls.get',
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
    },
  })
  .put('/b/:destinationBucket/o/:destinationObject/acl/:entity', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectAccessControlsUpdateParams,
    query: BModel.storageObjectAccessControlsUpdateQuery,
    body: 'ObjectAccessControl',
    response: { 200: 'ObjectAccessControl' },
    detail: {
      tags: ['objectAccessControls'],
      description: 'Updates an ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.update',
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
    },
  })
  .delete('/b/:destinationBucket/o/:destinationObject/acl/:entity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectAccessControlsDeleteParams,
    query: BModel.storageObjectAccessControlsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['objectAccessControls'],
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified object.',
      operationId: 'storage.objectAccessControls.delete',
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
    },
  })
  .patch(
    '/b/:destinationBucket/o/:destinationObject/acl/:entity',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: BModel.storageObjectAccessControlsPatchParams,
      query: BModel.storageObjectAccessControlsPatchQuery,
      body: 'ObjectAccessControl',
      response: { 200: 'ObjectAccessControl' },
      detail: {
        tags: ['objectAccessControls'],
        description: 'Patches an ACL entry on the specified object.',
        operationId: 'storage.objectAccessControls.patch',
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
      },
    },
  )
  .get('/b/:destinationBucket/o/:destinationObject/iam', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsGetIamPolicyParams,
    query: BModel.storageObjectsGetIamPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['objects'],
      description: 'Returns an IAM policy for the specified object.',
      operationId: 'storage.objects.getIamPolicy',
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
    },
  })
  .put('/b/:destinationBucket/o/:destinationObject/iam', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsSetIamPolicyParams,
    query: BModel.storageObjectsSetIamPolicyQuery,
    body: 'Policy',
    response: { 200: 'Policy' },
    detail: {
      tags: ['objects'],
      description: 'Updates an IAM policy for the specified object.',
      operationId: 'storage.objects.setIamPolicy',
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
    },
  })
  .get(
    '/b/:destinationBucket/o/:destinationObject/iam/testPermissions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: BModel.storageObjectsTestIamPermissionsParams,
      query: BModel.storageObjectsTestIamPermissionsQuery,
      response: { 200: 'TestIamPermissionsResponse' },
      detail: {
        tags: ['objects'],
        description:
          'Tests a set of permissions on the given object to see which, if any, are held by the caller.',
        operationId: 'storage.objects.testIamPermissions',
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
      },
    },
  )
  .post('/b/:destinationBucket/o/:destinationObject/restore', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsRestoreParams,
    query: BModel.storageObjectsRestoreQuery,
    body: 'Object',
    response: { 200: 'Object' },
    detail: {
      tags: ['objects'],
      description: 'Restores a soft-deleted object.',
      operationId: 'storage.objects.restore',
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
    },
  })
  .get('/b/:destinationBucket/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsOperationsListParams,
    query: BModel.storageBucketsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['operations'],
      description: 'Lists operations that match the specified filter in the request.',
      operationId: 'storage.buckets.operations.list',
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
    },
  })
  .get('/b/:destinationBucket/operations/:operationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsOperationsGetParams,
    query: BModel.storageBucketsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['operations'],
      description: 'Gets the latest state of a long-running operation.',
      operationId: 'storage.buckets.operations.get',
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
    },
  })
  .post('/b/:destinationBucket/operations/:operationId/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BModel.storageBucketsOperationsCancelParams,
    query: BModel.storageBucketsOperationsCancelQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['operations'],
      description:
        'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed.',
      operationId: 'storage.buckets.operations.cancel',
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
    },
  })
  .post('/b/:destinationBucket/o/:destinationObject/compose', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BModel.storageObjectsComposeParams,
    query: BModel.storageObjectsComposeQuery,
    body: 'ComposeRequest',
    response: { 200: 'Object' },
    detail: {
      tags: ['objects'],
      description: 'Concatenates a list of existing objects into a new object in the same bucket.',
      operationId: 'storage.objects.compose',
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
    },
  })
  .post(
    '/b/:destinationBucket/o/:destinationObject/copyTo/b/:destinationBucket/o/:destinationObject',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: BModel.storageObjectsCopyParams,
      query: BModel.storageObjectsCopyQuery,
      body: 'Object',
      response: { 200: 'Object' },
      detail: {
        tags: ['objects'],
        description:
          'Copies a source object to a destination object. Optionally overrides metadata.',
        operationId: 'storage.objects.copy',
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
      },
    },
  )
  .post(
    '/b/:destinationBucket/o/:destinationObject/rewriteTo/b/:destinationBucket/o/:destinationObject',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: BModel.storageObjectsRewriteParams,
      query: BModel.storageObjectsRewriteQuery,
      body: 'Object',
      response: { 200: 'RewriteResponse' },
      detail: {
        tags: ['objects'],
        description:
          'Rewrites a source object to a destination object. Optionally overrides metadata.',
        operationId: 'storage.objects.rewrite',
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
      },
    },
  )
