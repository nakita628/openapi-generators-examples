import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteLaunchConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteLaunchConfigurationTemplateRouter = t.router({
  postDeleteLaunchConfigurationTemplate: t.procedure
    .input(
      type({
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('ID of resource to be deleted.'),
      }),
    )
    .output(DeleteLaunchConfigurationTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
