import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BucketSchema,
  BucketsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PatchRetentionRulesSchema,
  PostBucketRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
} from '../components'

const t = initTRPC.create()

export const bucketsRouter = t.router({
  getBuckets: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'org?': 'string',
        'orgID?': 'string',
        'name?': 'string',
        'id?': 'string',
      }),
    )
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckets: t.procedure
    .input(PostBucketRequestSchema)
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketID: t.procedure
    .input(type({ bucketID: 'string' }))
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketID: t.procedure.input(type({ bucketID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBucketsBucketID: t.procedure
    .input(
      type({
        bucketID: 'string',
        'description?': 'string',
        'name?': 'string',
        'retentionRules?': PatchRetentionRulesSchema,
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDLabels: t.procedure
    .input(type({ bucketID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDLabels: t.procedure
    .input(type({ bucketID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDLabelsLabelID: t.procedure
    .input(type({ bucketID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDMembers: t.procedure
    .input(type({ bucketID: 'string' }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDMembers: t.procedure
    .input(type({ bucketID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDMembersUserID: t.procedure
    .input(type({ userID: 'string', bucketID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDOwners: t.procedure
    .input(type({ bucketID: 'string' }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDOwners: t.procedure
    .input(type({ bucketID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDOwnersUserID: t.procedure
    .input(type({ userID: 'string', bucketID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
