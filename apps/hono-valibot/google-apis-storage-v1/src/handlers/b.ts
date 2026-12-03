import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        project: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        prefix: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b',
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        project: v.string(),
        enableObjectRetention: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        predefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'private',
            'projectPrivate',
            'publicRead',
            'publicReadWrite',
          ]),
        ),
        predefinedDefaultObjectAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
      }),
    ),
    sValidator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          projection: v.picklist(['full', 'noAcl']),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          predefinedAcl: v.picklist([
            'authenticatedRead',
            'private',
            'projectPrivate',
            'publicRead',
            'publicReadWrite',
          ]),
          predefinedDefaultObjectAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          projection: v.picklist(['full', 'noAcl']),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          predefinedAcl: v.picklist([
            'authenticatedRead',
            'private',
            'projectPrivate',
            'publicRead',
            'publicReadWrite',
          ]),
          predefinedDefaultObjectAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          projection: v.picklist(['full', 'noAcl']),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', BucketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/acl',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', BucketAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/anywhereCaches',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    sValidator('json', AnywhereCacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    sValidator('param', v.object({ bucket: v.string(), anywhereCacheId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/anywhereCaches/:anywhereCacheId',
    sValidator('param', v.object({ bucket: v.string(), anywhereCacheId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    sValidator('json', AnywhereCacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/disable',
    sValidator('param', v.object({ bucket: v.string(), anywhereCacheId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/pause',
    sValidator('param', v.object({ bucket: v.string(), anywhereCacheId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/anywhereCaches/:anywhereCacheId/resume',
    sValidator('param', v.object({ bucket: v.string(), anywhereCacheId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/defaultObjectAcl',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/defaultObjectAcl/:entity',
    sValidator('param', v.object({ bucket: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/folders',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          delimiter: v.string(),
          endOffset: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          pageToken: v.string(),
          prefix: v.string(),
          startOffset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/folders',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          recursive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/folders/:folder',
    sValidator('param', v.object({ bucket: v.string(), folder: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/folders/:folder',
    sValidator('param', v.object({ bucket: v.string(), folder: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/folders/:sourceFolder/renameTo/folders/:destinationFolder',
    sValidator(
      'param',
      v.object({ bucket: v.string(), sourceFolder: v.string(), destinationFolder: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifSourceMetagenerationMatch: v.string(),
          ifSourceMetagenerationNotMatch: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          optionsRequestedPolicyVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/iam',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam/testPermissions',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        permissions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        userProject: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/lockRetentionPolicy',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.string(),
        userProject: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          pageToken: v.string(),
          prefix: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/managedFolders',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    sValidator('json', ManagedFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder',
    sValidator('param', v.object({ bucket: v.string(), managedFolder: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/managedFolders/:managedFolder',
    sValidator('param', v.object({ bucket: v.string(), managedFolder: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    sValidator('param', v.object({ bucket: v.string(), managedFolder: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          optionsRequestedPolicyVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/managedFolders/:managedFolder/iam',
    sValidator('param', v.object({ bucket: v.string(), managedFolder: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/managedFolders/:managedFolder/iam/testPermissions',
    sValidator('param', v.object({ bucket: v.string(), managedFolder: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        permissions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        userProject: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/notificationConfigs',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs/:notification',
    sValidator('param', v.object({ bucket: v.string(), notification: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/notificationConfigs/:notification',
    sValidator('param', v.object({ bucket: v.string(), notification: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          delimiter: v.string(),
          endOffset: v.string(),
          includeFoldersAsPrefixes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeTrailingDelimiter: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          matchGlob: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          pageToken: v.string(),
          prefix: v.string(),
          projection: v.picklist(['full', 'noAcl']),
          softDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          startOffset: v.string(),
          userProject: v.string(),
          versions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          contentEncoding: v.string(),
          ifGenerationMatch: v.string(),
          ifGenerationNotMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          kmsKeyName: v.string(),
          name: v.string(),
          predefinedAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          projection: v.picklist(['full', 'noAcl']),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/bulkRestore',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    sValidator('json', BulkRestoreObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/watch',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          delimiter: v.string(),
          endOffset: v.string(),
          includeTrailingDelimiter: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          pageToken: v.string(),
          prefix: v.string(),
          projection: v.picklist(['full', 'noAcl']),
          startOffset: v.string(),
          userProject: v.string(),
          versions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          ifGenerationMatch: v.string(),
          ifGenerationNotMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          projection: v.picklist(['full', 'noAcl']),
          softDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          ifGenerationMatch: v.string(),
          ifGenerationNotMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          overrideUnlockedRetention: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          predefinedAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          projection: v.picklist(['full', 'noAcl']),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          ifGenerationMatch: v.string(),
          ifGenerationNotMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          ifGenerationMatch: v.string(),
          ifGenerationNotMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          overrideUnlockedRetention: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          predefinedAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          projection: v.picklist(['full', 'noAcl']),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/:object/acl',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), object: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), object: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), object: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object/acl/:entity',
    sValidator('param', v.object({ bucket: v.string(), object: v.string(), entity: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectAccessControlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/iam',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          generation: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam/testPermissions',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        permissions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/:object/restore',
    sValidator('param', v.object({ bucket: v.string(), object: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        copySourceAcl: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        generation: v.string(),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
      }),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/operations',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/operations/:operationId',
    sValidator('param', v.object({ bucket: v.string(), operationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/operations/:operationId/cancel',
    sValidator('param', v.object({ bucket: v.string(), operationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:destinationBucket/o/:destinationObject/compose',
    sValidator('param', v.object({ destinationBucket: v.string(), destinationObject: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          destinationPredefinedAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          ifGenerationMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          kmsKeyName: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ComposeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/copyTo/b/:destinationBucket/o/:destinationObject',
    sValidator(
      'param',
      v.object({
        sourceBucket: v.string(),
        sourceObject: v.string(),
        destinationBucket: v.string(),
        destinationObject: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          destinationKmsKeyName: v.string(),
          destinationPredefinedAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          ifGenerationMatch: v.string(),
          ifGenerationNotMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          ifSourceGenerationMatch: v.string(),
          ifSourceGenerationNotMatch: v.string(),
          ifSourceMetagenerationMatch: v.string(),
          ifSourceMetagenerationNotMatch: v.string(),
          projection: v.picklist(['full', 'noAcl']),
          sourceGeneration: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/rewriteTo/b/:destinationBucket/o/:destinationObject',
    sValidator(
      'param',
      v.object({
        sourceBucket: v.string(),
        sourceObject: v.string(),
        destinationBucket: v.string(),
        destinationObject: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          destinationKmsKeyName: v.string(),
          destinationPredefinedAcl: v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
          ifGenerationMatch: v.string(),
          ifGenerationNotMatch: v.string(),
          ifMetagenerationMatch: v.string(),
          ifMetagenerationNotMatch: v.string(),
          ifSourceGenerationMatch: v.string(),
          ifSourceGenerationNotMatch: v.string(),
          ifSourceMetagenerationMatch: v.string(),
          ifSourceMetagenerationNotMatch: v.string(),
          maxBytesRewrittenPerCall: v.string(),
          projection: v.picklist(['full', 'noAcl']),
          rewriteToken: v.string(),
          sourceGeneration: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    sValidator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
