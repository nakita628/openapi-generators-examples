import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const untagResourceRouter = t.router({
  postUntagResourceResourceArnTagKeys: t.procedure
    .input(
      type({
        resourceArn: type('string').and(
          /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
        ),
        tagKeys: type(TagKeySchema).array(),
      }),
    )
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
