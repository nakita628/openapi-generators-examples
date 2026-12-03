import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BucketSchema,
  BucketAccessControlSchema,
  BucketAccessControlsSchema,
  BucketsSchema,
  ChannelSchema,
  ComposeRequestSchema,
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('json', BucketAccessControlSchema),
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), entity: z.string() })),
    validator(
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
    validator('json', ObjectAccessControlSchema),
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), notification: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), notification: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
        startOffset: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        versions: z.stringbool().exactOptional(),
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
        userProject: z.string().exactOptional(),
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string(), entity: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ bucket: z.string(), object: z.string() })),
    validator(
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
    validator('param', z.object({ destinationBucket: z.string(), destinationObject: z.string() })),
    validator(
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
      z.object({
        sourceBucket: z.string(),
        sourceObject: z.string(),
        destinationBucket: z.string(),
        destinationObject: z.string(),
      }),
    ),
    validator(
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
      z.object({
        sourceBucket: z.string(),
        sourceObject: z.string(),
        destinationBucket: z.string(),
        destinationObject: z.string(),
      }),
    ),
    validator(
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
    validator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
