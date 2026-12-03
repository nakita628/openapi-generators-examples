import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddResourceMemberRequestBodySchema,
  BucketSchema,
  BucketsSchema,
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PatchBucketRequestSchema,
  PostBucketRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
} from '../components'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    describeRoute({
      operationId: 'GetBuckets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketsSchema) } },
          description: 'A list of buckets',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all buckets',
      tags: ['Buckets'],
    }),
    validator(
      'query',
      v.object({
        offset: v.optional(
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
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        after: v.optional(v.string()),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        name: v.optional(v.string()),
        id: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets',
    describeRoute({
      operationId: 'PostBuckets',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'Bucket created',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Request body failed validation',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a bucket',
      tags: ['Buckets'],
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', PostBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID',
    describeRoute({
      operationId: 'GetBucketsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'Bucket details',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID',
    describeRoute({
      operationId: 'DeleteBucketsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bucket not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID',
    describeRoute({
      operationId: 'PatchBucketsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BucketSchema) } },
          description: 'An updated bucket',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', PatchBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/labels',
    describeRoute({
      operationId: 'GetBucketsIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a bucket',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/labels',
    describeRoute({
      operationId: 'PostBucketsIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The newly added label',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteBucketsIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bucket not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string(), labelID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/members',
    describeRoute({
      operationId: 'GetBucketsIDMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
          description: 'A list of bucket members',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all users with member privileges for a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/members',
    describeRoute({
      operationId: 'PostBucketsIDMembers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
          description: 'Member added to bucket',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/members/:userID',
    describeRoute({
      operationId: 'DeleteBucketsIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ userID: v.string(), bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/owners',
    describeRoute({
      operationId: 'GetBucketsIDOwners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
          description: 'A list of bucket owners',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/owners',
    describeRoute({
      operationId: 'PostBucketsIDOwners',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
          description: 'Bucket owner added',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/owners/:userID',
    describeRoute({
      operationId: 'DeleteBucketsIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a bucket',
      tags: ['Buckets'],
    }),
    validator('param', v.object({ userID: v.string(), bucketID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
