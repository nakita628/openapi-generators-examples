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
  getBBucketDefaultObjectAclHandler,
  postBBucketDefaultObjectAclHandler,
  getBBucketDefaultObjectAclEntityHandler,
  putBBucketDefaultObjectAclEntityHandler,
  deleteBBucketDefaultObjectAclEntityHandler,
  patchBBucketDefaultObjectAclEntityHandler,
  getBBucketIamHandler,
  putBBucketIamHandler,
  getBBucketIamTestPermissionsHandler,
  postBBucketLockRetentionPolicyHandler,
  getBBucketNotificationConfigsHandler,
  postBBucketNotificationConfigsHandler,
  getBBucketNotificationConfigsNotificationHandler,
  deleteBBucketNotificationConfigsNotificationHandler,
  getBBucketOHandler,
  postBBucketOHandler,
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
