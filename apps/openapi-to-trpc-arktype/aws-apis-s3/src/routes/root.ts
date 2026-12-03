import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBucketKeyUploadId: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'max-parts?': 'number.integer',
        'part-number-marker?': 'number.integer',
        uploadId: 'string',
        'MaxParts?': 'string',
        'PartNumberMarker?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyUploadId: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        uploadId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyUploadId: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        uploadId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySource: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucket: t.procedure
    .input(
      type({
        Bucket: 'string',
        'delimiter?': 'string',
        'encoding-type?': type("'url'").describe(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
        'marker?': 'string',
        'max-keys?': 'number.integer',
        'prefix?': 'string',
        'MaxKeys?': 'string',
        'Marker?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucket: t.procedure.input(type({ Bucket: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBucket: t.procedure.input(type({ Bucket: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headBucket: t.procedure.input(type({ Bucket: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBucketKeyUploads: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        uploads: 'true',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalyticsId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', analytics: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAnalyticsId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', analytics: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketAnalyticsId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', analytics: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketCors: t.procedure.input(type({ Bucket: 'string', cors: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBucketCors: t.procedure.input(type({ Bucket: 'string', cors: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBucketCors: t.procedure.input(type({ Bucket: 'string', cors: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketEncryption: t.procedure
    .input(type({ Bucket: 'string', encryption: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketEncryption: t.procedure
    .input(type({ Bucket: 'string', encryption: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketEncryption: t.procedure
    .input(type({ Bucket: 'string', encryption: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTieringId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', 'intelligent-tiering': 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketIntelligentTieringId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', 'intelligent-tiering': 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketIntelligentTieringId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', 'intelligent-tiering': 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventoryId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', inventory: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketInventoryId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', inventory: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketInventoryId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', inventory: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLifecycle: t.procedure.input(type({ Bucket: 'string', lifecycle: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBucketLifecycle: t.procedure
    .input(type({ Bucket: 'string', lifecycle: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketLifecycle: t.procedure
    .input(type({ Bucket: 'string', lifecycle: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetricsId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', metrics: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketMetricsId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', metrics: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketMetricsId: t.procedure
    .input(type({ Bucket: 'string', id: 'string', metrics: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketOwnershipControls: t.procedure
    .input(type({ Bucket: 'string', ownershipControls: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketOwnershipControls: t.procedure
    .input(type({ Bucket: 'string', ownershipControls: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketOwnershipControls: t.procedure
    .input(type({ Bucket: 'string', ownershipControls: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicy: t.procedure.input(type({ Bucket: 'string', policy: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBucketPolicy: t.procedure.input(type({ Bucket: 'string', policy: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBucketPolicy: t.procedure.input(type({ Bucket: 'string', policy: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketReplication: t.procedure
    .input(type({ Bucket: 'string', replication: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketReplication: t.procedure
    .input(type({ Bucket: 'string', replication: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketReplication: t.procedure
    .input(type({ Bucket: 'string', replication: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketTagging: t.procedure.input(type({ Bucket: 'string', tagging: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBucketTagging: t.procedure.input(type({ Bucket: 'string', tagging: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBucketTagging: t.procedure
    .input(type({ Bucket: 'string', tagging: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketWebsite: t.procedure.input(type({ Bucket: 'string', website: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBucketWebsite: t.procedure.input(type({ Bucket: 'string', website: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBucketWebsite: t.procedure
    .input(type({ Bucket: 'string', website: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKey: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'response-cache-control?': 'string',
        'response-content-disposition?': 'string',
        'response-content-encoding?': 'string',
        'response-content-language?': 'string',
        'response-content-type?': 'string',
        'response-expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'versionId?': 'string',
        'partNumber?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKey: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKey: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headBucketKey: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        'partNumber?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTagging: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        tagging: 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyTagging: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        tagging: 'true',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyTagging: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        tagging: 'true',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketDelete: t.procedure.input(type({ Bucket: 'string', delete: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketPublicAccessBlock: t.procedure
    .input(type({ Bucket: 'string', publicAccessBlock: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketPublicAccessBlock: t.procedure
    .input(type({ Bucket: 'string', publicAccessBlock: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketPublicAccessBlock: t.procedure
    .input(type({ Bucket: 'string', publicAccessBlock: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAccelerate: t.procedure
    .input(type({ Bucket: 'string', accelerate: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAccelerate: t.procedure
    .input(type({ Bucket: 'string', accelerate: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAcl: t.procedure.input(type({ Bucket: 'string', acl: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBucketAcl: t.procedure.input(type({ Bucket: 'string', acl: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketLifecycleDeprecated: t.procedure
    .input(type({ Bucket: 'string', lifecycle: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLifecycleDeprecated: t.procedure
    .input(type({ Bucket: 'string', lifecycle: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLocation: t.procedure.input(type({ Bucket: 'string', location: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketLogging: t.procedure.input(type({ Bucket: 'string', logging: 'true' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBucketLogging: t.procedure.input(type({ Bucket: 'string', logging: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketNotification: t.procedure
    .input(type({ Bucket: 'string', notification: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotification: t.procedure
    .input(type({ Bucket: 'string', notification: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketNotificationDeprecated: t.procedure
    .input(type({ Bucket: 'string', notification: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotificationDeprecated: t.procedure
    .input(type({ Bucket: 'string', notification: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicyStatus: t.procedure
    .input(type({ Bucket: 'string', policyStatus: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketRequestPayment: t.procedure
    .input(type({ Bucket: 'string', requestPayment: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketRequestPayment: t.procedure
    .input(type({ Bucket: 'string', requestPayment: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersioning: t.procedure
    .input(type({ Bucket: 'string', versioning: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketVersioning: t.procedure
    .input(type({ Bucket: 'string', versioning: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAcl: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        acl: 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyAcl: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        acl: 'true',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAttributesXAmzObjectAttributes: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        attributes: 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyLegalHold: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        'legal-hold': 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyLegalHold: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        'legal-hold': 'true',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketObjectLock: t.procedure
    .input(type({ Bucket: 'string', 'object-lock': 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketObjectLock: t.procedure
    .input(type({ Bucket: 'string', 'object-lock': 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyRetention: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        retention: 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyRetention: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        retention: 'true',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTorrent: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        torrent: 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalytics: t.procedure
    .input(type({ Bucket: 'string', 'continuation-token?': 'string', analytics: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTiering: t.procedure
    .input(
      type({ Bucket: 'string', 'continuation-token?': 'string', 'intelligent-tiering': 'true' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventory: t.procedure
    .input(type({ Bucket: 'string', 'continuation-token?': 'string', inventory: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetrics: t.procedure
    .input(type({ Bucket: 'string', 'continuation-token?': 'string', metrics: 'true' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketUploads: t.procedure
    .input(
      type({
        Bucket: 'string',
        'delimiter?': 'string',
        'encoding-type?': type("'url'").describe(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
        'key-marker?': 'string',
        'max-uploads?': 'number.integer',
        'prefix?': 'string',
        'upload-id-marker?': 'string',
        'MaxUploads?': 'string',
        'KeyMarker?': 'string',
        'UploadIdMarker?': 'string',
        uploads: 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersions: t.procedure
    .input(
      type({
        Bucket: 'string',
        'delimiter?': 'string',
        'encoding-type?': type("'url'").describe(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
        'key-marker?': 'string',
        'max-keys?': 'number.integer',
        'prefix?': 'string',
        'version-id-marker?': 'string',
        'MaxKeys?': 'string',
        'KeyMarker?': 'string',
        'VersionIdMarker?': 'string',
        versions: 'true',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketListType2: t.procedure
    .input(
      type({
        Bucket: 'string',
        'delimiter?': 'string',
        'encoding-type?': type("'url'").describe(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
        'max-keys?': 'number.integer',
        'prefix?': 'string',
        'continuation-token?': 'string',
        'fetch-owner?': 'boolean',
        'start-after?': 'string',
        'MaxKeys?': 'string',
        'ContinuationToken?': 'string',
        'list-type': "'2'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyRestore: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'versionId?': 'string',
        restore: 'true',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeySelectSelectType2: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        select: 'true',
        'select-type': "'2'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyPartNumberUploadId: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        partNumber: 'number.integer',
        uploadId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySourcePartNumberUploadId: t.procedure
    .input(
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        partNumber: 'number.integer',
        uploadId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
