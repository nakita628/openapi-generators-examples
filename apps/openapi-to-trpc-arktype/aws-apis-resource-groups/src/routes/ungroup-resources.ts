import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceArnSchema, UngroupResourcesOutputSchema } from '../components'

const t = initTRPC.create()

export const ungroupResourcesRouter = t.router({
  postUngroupResources: t.procedure
    .input(
      type({
        Group: type('string')
          .and(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe(
            'The name or the ARN of the resource group from which to remove the resources.',
          ),
        ResourceArns: type(type(ResourceArnSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The ARNs of the resources to be removed from the group.'),
      }),
    )
    .output(UngroupResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
