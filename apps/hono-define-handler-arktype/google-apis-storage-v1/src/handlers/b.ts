import { Hono } from 'hono'
import {
  getBHandler,
  postBHandler,
  getBBucketHandler,
  putBBucketHandler,
  deleteBBucketHandler,
  patchBBucketHandler,
  getBBucketAclHandler,
  postBBucketAclHandler,
  getBBucketAclEntityHandler,
  putBBucketAclEntityHandler,
  deleteBBucketAclEntityHandler,
  patchBBucketAclEntityHandler,
  getBBucketAnywhereCachesHandler,
  postBBucketAnywhereCachesHandler,
  getBBucketAnywhereCachesAnywhereCacheIdHandler,
  patchBBucketAnywhereCachesAnywhereCacheIdHandler,
  postBBucketAnywhereCachesAnywhereCacheIdDisableHandler,
  postBBucketAnywhereCachesAnywhereCacheIdPauseHandler,
  postBBucketAnywhereCachesAnywhereCacheIdResumeHandler,
  getBBucketDefaultObjectAclHandler,
  postBBucketDefaultObjectAclHandler,
  getBBucketDefaultObjectAclEntityHandler,
  putBBucketDefaultObjectAclEntityHandler,
  deleteBBucketDefaultObjectAclEntityHandler,
  patchBBucketDefaultObjectAclEntityHandler,
  getBBucketFoldersHandler,
  postBBucketFoldersHandler,
  getBBucketFoldersFolderHandler,
  deleteBBucketFoldersFolderHandler,
  postBBucketFoldersSourceFolderRenameToFoldersDestinationFolderHandler,
  getBBucketIamHandler,
  putBBucketIamHandler,
  getBBucketIamTestPermissionsHandler,
  postBBucketLockRetentionPolicyHandler,
  getBBucketManagedFoldersHandler,
  postBBucketManagedFoldersHandler,
  getBBucketManagedFoldersManagedFolderHandler,
  deleteBBucketManagedFoldersManagedFolderHandler,
  getBBucketManagedFoldersManagedFolderIamHandler,
  putBBucketManagedFoldersManagedFolderIamHandler,
  getBBucketManagedFoldersManagedFolderIamTestPermissionsHandler,
  getBBucketNotificationConfigsHandler,
  postBBucketNotificationConfigsHandler,
  getBBucketNotificationConfigsNotificationHandler,
  deleteBBucketNotificationConfigsNotificationHandler,
  getBBucketOHandler,
  postBBucketOHandler,
  postBBucketOBulkRestoreHandler,
  postBBucketOWatchHandler,
  getBBucketOObjectHandler,
  putBBucketOObjectHandler,
  deleteBBucketOObjectHandler,
  patchBBucketOObjectHandler,
  getBBucketOObjectAclHandler,
  postBBucketOObjectAclHandler,
  getBBucketOObjectAclEntityHandler,
  putBBucketOObjectAclEntityHandler,
  deleteBBucketOObjectAclEntityHandler,
  patchBBucketOObjectAclEntityHandler,
  getBBucketOObjectIamHandler,
  putBBucketOObjectIamHandler,
  getBBucketOObjectIamTestPermissionsHandler,
  postBBucketOObjectRestoreHandler,
  getBBucketOperationsHandler,
  getBBucketOperationsOperationIdHandler,
  postBBucketOperationsOperationIdCancelHandler,
  postBDestinationBucketODestinationObjectComposeHandler,
  postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectHandler,
  postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectHandler,
} from '../routes'

export const bHandler = new Hono()
  .get(
    '/b',
    getBHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b',
    postBHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket',
    getBBucketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket',
    putBBucketHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket',
    deleteBBucketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/b/:bucket',
    patchBBucketHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/acl',
    getBBucketAclHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/acl',
    postBBucketAclHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/acl/:entity',
    getBBucketAclEntityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket/acl/:entity',
    putBBucketAclEntityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket/acl/:entity',
    deleteBBucketAclEntityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/b/:bucket/acl/:entity',
    patchBBucketAclEntityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/anywhereCaches',
    getBBucketAnywhereCachesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/anywhereCaches',
    postBBucketAnywhereCachesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    getBBucketAnywhereCachesAnywhereCacheIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    patchBBucketAnywhereCachesAnywhereCacheIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/disable',
    postBBucketAnywhereCachesAnywhereCacheIdDisableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/pause',
    postBBucketAnywhereCachesAnywhereCacheIdPauseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/resume',
    postBBucketAnywhereCachesAnywhereCacheIdResumeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/defaultObjectAcl',
    getBBucketDefaultObjectAclHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/defaultObjectAcl',
    postBBucketDefaultObjectAclHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/defaultObjectAcl/:entity',
    getBBucketDefaultObjectAclEntityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket/defaultObjectAcl/:entity',
    putBBucketDefaultObjectAclEntityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket/defaultObjectAcl/:entity',
    deleteBBucketDefaultObjectAclEntityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/b/:bucket/defaultObjectAcl/:entity',
    patchBBucketDefaultObjectAclEntityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/folders',
    getBBucketFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/folders',
    postBBucketFoldersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/folders/:folder',
    getBBucketFoldersFolderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket/folders/:folder',
    deleteBBucketFoldersFolderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/folders/:sourceFolder/renameTo/folders/:destinationFolder',
    postBBucketFoldersSourceFolderRenameToFoldersDestinationFolderHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/b/:bucket/iam',
    getBBucketIamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket/iam',
    putBBucketIamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/iam/testPermissions',
    getBBucketIamTestPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/lockRetentionPolicy',
    postBBucketLockRetentionPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/managedFolders',
    getBBucketManagedFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/managedFolders',
    postBBucketManagedFoldersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder',
    getBBucketManagedFoldersManagedFolderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket/managedFolders/:managedFolder',
    deleteBBucketManagedFoldersManagedFolderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    getBBucketManagedFoldersManagedFolderIamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    putBBucketManagedFoldersManagedFolderIamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam/testPermissions',
    getBBucketManagedFoldersManagedFolderIamTestPermissionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/b/:bucket/notificationConfigs',
    getBBucketNotificationConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/notificationConfigs',
    postBBucketNotificationConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/notificationConfigs/:notification',
    getBBucketNotificationConfigsNotificationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket/notificationConfigs/:notification',
    deleteBBucketNotificationConfigsNotificationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/o',
    getBBucketOHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/o',
    postBBucketOHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/o/bulkRestore',
    postBBucketOBulkRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/o/watch',
    postBBucketOWatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/o/:object',
    getBBucketOObjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket/o/:object',
    putBBucketOObjectHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket/o/:object',
    deleteBBucketOObjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/b/:bucket/o/:object',
    patchBBucketOObjectHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/o/:object/acl',
    getBBucketOObjectAclHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/o/:object/acl',
    postBBucketOObjectAclHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/o/:object/acl/:entity',
    getBBucketOObjectAclEntityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket/o/:object/acl/:entity',
    putBBucketOObjectAclEntityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/b/:bucket/o/:object/acl/:entity',
    deleteBBucketOObjectAclEntityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/b/:bucket/o/:object/acl/:entity',
    patchBBucketOObjectAclEntityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/o/:object/iam',
    getBBucketOObjectIamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/b/:bucket/o/:object/iam',
    putBBucketOObjectIamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/o/:object/iam/testPermissions',
    getBBucketOObjectIamTestPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/o/:object/restore',
    postBBucketOObjectRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/operations',
    getBBucketOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/b/:bucket/operations/:operationId',
    getBBucketOperationsOperationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:bucket/operations/:operationId/cancel',
    postBBucketOperationsOperationIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:destinationBucket/o/:destinationObject/compose',
    postBDestinationBucketODestinationObjectComposeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/copyTo/b/:destinationBucket/o/:destinationObject',
    postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/rewriteTo/b/:destinationBucket/o/:destinationObject',
    postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
