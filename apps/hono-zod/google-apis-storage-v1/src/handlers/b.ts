import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AnywhereCacheSchema,
  BucketSchema,
  BucketAccessControlSchema,
  BulkRestoreObjectsRequestSchema,
  ChannelSchema,
  ComposeRequestSchema,
  FolderSchema,
  ManagedFolderSchema,
  NotificationSchema,
  ObjectSchema,
  ObjectAccessControlSchema,
  PolicySchema,
} from '../components'

export const bHandler = new Hono()
  .get(
    '/b',
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        project: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b',
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        project: z.string(),
        enableObjectRetention: z.stringbool().exactOptional(),
        predefinedAcl: z
          .enum(['authenticatedRead', 'private', 'projectPrivate', 'publicRead', 'publicReadWrite'])
          .exactOptional(),
        predefinedDefaultObjectAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        predefinedAcl: z
          .enum(['authenticatedRead', 'private', 'projectPrivate', 'publicRead', 'publicReadWrite'])
          .exactOptional(),
        predefinedDefaultObjectAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        predefinedAcl: z
          .enum(['authenticatedRead', 'private', 'projectPrivate', 'publicRead', 'publicReadWrite'])
          .exactOptional(),
        predefinedDefaultObjectAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/acl',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/anywhereCaches',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AnywhereCacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    sValidator('param', z.object({ bucket: z.string(), anywhereCacheId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    sValidator('param', z.object({ bucket: z.string(), anywhereCacheId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AnywhereCacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/disable',
    sValidator('param', z.object({ bucket: z.string(), anywhereCacheId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/pause',
    sValidator('param', z.object({ bucket: z.string(), anywhereCacheId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/resume',
    sValidator('param', z.object({ bucket: z.string(), anywhereCacheId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/defaultObjectAcl',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', z.object({ bucket: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/folders',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
        endOffset: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        startOffset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/folders',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        recursive: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/folders/:folder',
    sValidator('param', z.object({ bucket: z.string(), folder: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/folders/:folder',
    sValidator('param', z.object({ bucket: z.string(), folder: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/folders/:sourceFolder/renameTo/folders/:destinationFolder',
    sValidator(
      'param',
      z.object({ bucket: z.string(), sourceFolder: z.string(), destinationFolder: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifSourceMetagenerationMatch: z.string().exactOptional(),
        ifSourceMetagenerationNotMatch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        optionsRequestedPolicyVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/iam',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam/testPermissions',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        permissions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/lockRetentionPolicy',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/managedFolders',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ManagedFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder',
    sValidator('param', z.object({ bucket: z.string(), managedFolder: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/managedFolders/:managedFolder',
    sValidator('param', z.object({ bucket: z.string(), managedFolder: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    sValidator('param', z.object({ bucket: z.string(), managedFolder: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        optionsRequestedPolicyVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    sValidator('param', z.object({ bucket: z.string(), managedFolder: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam/testPermissions',
    sValidator('param', z.object({ bucket: z.string(), managedFolder: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        permissions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/notificationConfigs',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs/:notification',
    sValidator('param', z.object({ bucket: z.string(), notification: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/notificationConfigs/:notification',
    sValidator('param', z.object({ bucket: z.string(), notification: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
        endOffset: z.string().exactOptional(),
        includeFoldersAsPrefixes: z.stringbool().exactOptional(),
        includeTrailingDelimiter: z.stringbool().exactOptional(),
        matchGlob: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        softDeleted: z.stringbool().exactOptional(),
        startOffset: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        versions: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        contentEncoding: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        kmsKeyName: z.string().exactOptional(),
        name: z.string().exactOptional(),
        predefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/bulkRestore',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', BulkRestoreObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/watch',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
        endOffset: z.string().exactOptional(),
        includeTrailingDelimiter: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        startOffset: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        versions: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        softDeleted: z.stringbool().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        overrideUnlockedRetention: z.stringbool().exactOptional(),
        predefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        overrideUnlockedRetention: z.stringbool().exactOptional(),
        predefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/:object/acl',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/iam',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam/testPermissions',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        permissions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/:object/restore',
    sValidator('param', z.object({ bucket: z.string(), object: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        copySourceAcl: z.stringbool().exactOptional(),
        generation: z.string(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/operations',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/operations/:operationId',
    sValidator('param', z.object({ bucket: z.string(), operationId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/operations/:operationId/cancel',
    sValidator('param', z.object({ bucket: z.string(), operationId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:destinationBucket/o/:destinationObject/compose',
    sValidator('param', z.object({ destinationBucket: z.string(), destinationObject: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        destinationPredefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        kmsKeyName: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ComposeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/copyTo/b/:destinationBucket/o/:destinationObject',
    sValidator(
      'param',
      z.object({
        sourceBucket: z.string(),
        sourceObject: z.string(),
        destinationBucket: z.string(),
        destinationObject: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        destinationKmsKeyName: z.string().exactOptional(),
        destinationPredefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        ifSourceGenerationMatch: z.string().exactOptional(),
        ifSourceGenerationNotMatch: z.string().exactOptional(),
        ifSourceMetagenerationMatch: z.string().exactOptional(),
        ifSourceMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        sourceGeneration: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/rewriteTo/b/:destinationBucket/o/:destinationObject',
    sValidator(
      'param',
      z.object({
        sourceBucket: z.string(),
        sourceObject: z.string(),
        destinationBucket: z.string(),
        destinationObject: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        destinationKmsKeyName: z.string().exactOptional(),
        destinationPredefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        ifSourceGenerationMatch: z.string().exactOptional(),
        ifSourceGenerationNotMatch: z.string().exactOptional(),
        ifSourceMetagenerationMatch: z.string().exactOptional(),
        ifSourceMetagenerationNotMatch: z.string().exactOptional(),
        maxBytesRewrittenPerCall: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        rewriteToken: z.string().exactOptional(),
        sourceGeneration: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
