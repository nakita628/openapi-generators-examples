import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceOutputSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagValueSchema,
  UntagResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsWorkloadArn: t.procedure
    .input(type({ WorkloadArn: type('string').describe('The ARN for the workload.') }))
    .output(ListTagsForResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsWorkloadArn: t.procedure
    .input(
      type({
        WorkloadArn: type('string').describe('The ARN for the workload.'),
        Tags: type({ '[string]': TagValueSchema }).describe('The tags for the resource.'),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsWorkloadArnTagKeys: t.procedure
    .input(
      type({
        WorkloadArn: type('string').describe('The ARN for the workload.'),
        tagKeys: type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
