import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagResourceResultSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule to tag.'),
        Tags: type({ '[string]': TagValueSchema }).describe(
          'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
        ),
      }),
    )
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
