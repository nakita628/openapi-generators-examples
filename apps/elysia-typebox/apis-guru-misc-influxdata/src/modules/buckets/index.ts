import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  BucketSchema,
  BucketsSchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  PatchBucketRequestSchema,
  PatchRetentionRuleSchema,
  PatchRetentionRulesSchema,
  PostBucketRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RetentionRuleSchema,
  RetentionRulesSchema,
  SchemaTypeSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { BucketsModel } from './model'

export const buckets = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Bucket: BucketSchema,
    Buckets: BucketsSchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    PatchBucketRequest: PatchBucketRequestSchema,
    PatchRetentionRule: PatchRetentionRuleSchema,
    PatchRetentionRules: PatchRetentionRulesSchema,
    PostBucketRequest: PostBucketRequestSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    RetentionRule: RetentionRuleSchema,
    RetentionRules: RetentionRulesSchema,
    SchemaType: SchemaTypeSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/buckets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BucketsModel.GetBucketsQuery,
    headers: BucketsModel.GetBucketsHeaders,
    response: { 200: 'Buckets', default: 'Error' },
    detail: { tags: ['Buckets'], summary: 'List all buckets', operationId: 'GetBuckets' },
  })
  .post('/buckets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BucketsModel.PostBucketsHeaders,
    body: 'PostBucketRequest',
    response: { 201: 'Bucket', 422: 'Error', default: 'Error' },
    detail: { tags: ['Buckets'], summary: 'Create a bucket', operationId: 'PostBuckets' },
  })
  .get('/buckets/:bucketID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDParams,
    headers: BucketsModel.GetBucketsIDHeaders,
    response: { 200: 'Bucket', default: 'Error' },
    detail: { tags: ['Buckets'], summary: 'Retrieve a bucket', operationId: 'GetBucketsID' },
  })
  .delete('/buckets/:bucketID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDParams,
    headers: BucketsModel.DeleteBucketsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: { tags: ['Buckets'], summary: 'Delete a bucket', operationId: 'DeleteBucketsID' },
  })
  .patch('/buckets/:bucketID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PatchBucketsIDParams,
    headers: BucketsModel.PatchBucketsIDHeaders,
    body: 'PatchBucketRequest',
    response: { 200: 'Bucket', default: 'Error' },
    detail: { tags: ['Buckets'], summary: 'Update a bucket', operationId: 'PatchBucketsID' },
  })
  .get('/buckets/:bucketID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDLabelsParams,
    headers: BucketsModel.GetBucketsIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'List all labels for a bucket',
      operationId: 'GetBucketsIDLabels',
    },
  })
  .post('/buckets/:bucketID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PostBucketsIDLabelsParams,
    headers: BucketsModel.PostBucketsIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'Add a label to a bucket',
      operationId: 'PostBucketsIDLabels',
    },
  })
  .delete('/buckets/:bucketID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDLabelsIDParams,
    headers: BucketsModel.DeleteBucketsIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'Delete a label from a bucket',
      operationId: 'DeleteBucketsIDLabelsID',
    },
  })
  .get('/buckets/:bucketID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDMembersParams,
    headers: BucketsModel.GetBucketsIDMembersHeaders,
    response: { 200: 'ResourceMembers', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'List all users with member privileges for a bucket',
      operationId: 'GetBucketsIDMembers',
    },
  })
  .post('/buckets/:bucketID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PostBucketsIDMembersParams,
    headers: BucketsModel.PostBucketsIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceMember', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'Add a member to a bucket',
      operationId: 'PostBucketsIDMembers',
    },
  })
  .delete('/buckets/:bucketID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDMembersIDParams,
    headers: BucketsModel.DeleteBucketsIDMembersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'Remove a member from a bucket',
      operationId: 'DeleteBucketsIDMembersID',
    },
  })
  .get('/buckets/:bucketID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDOwnersParams,
    headers: BucketsModel.GetBucketsIDOwnersHeaders,
    response: { 200: 'ResourceOwners', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'List all owners of a bucket',
      operationId: 'GetBucketsIDOwners',
    },
  })
  .post('/buckets/:bucketID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PostBucketsIDOwnersParams,
    headers: BucketsModel.PostBucketsIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceOwner', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'Add an owner to a bucket',
      operationId: 'PostBucketsIDOwners',
    },
  })
  .delete('/buckets/:bucketID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDOwnersIDParams,
    headers: BucketsModel.DeleteBucketsIDOwnersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'Remove an owner from a bucket',
      operationId: 'DeleteBucketsIDOwnersID',
    },
  })
