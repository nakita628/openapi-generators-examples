import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const untagresourceRouter = t.router({
  postUntagresource: t.procedure
    .input(
      type({
        'resourceShareArn?': type('string').describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        ),
        tagKeys: type(TagKeySchema)
          .array()
          .describe('Specifies a list of one or more tag keys that you want to remove.'),
        'resourceArn?': type('string').describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        ),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
