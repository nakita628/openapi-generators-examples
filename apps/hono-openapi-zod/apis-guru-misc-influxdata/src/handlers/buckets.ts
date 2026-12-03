import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        after: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ userID: z.string(), bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ userID: z.string(), bucketID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
