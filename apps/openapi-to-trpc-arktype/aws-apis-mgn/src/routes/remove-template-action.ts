import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RemoveTemplateActionResponseSchema } from '../components'

const t = initTRPC.create()

export const RemoveTemplateActionRouter = t.router({
  postRemoveTemplateAction: t.procedure
    .input(
      type({
        actionID: type('string')
          .and(/[0-9a-zA-Z]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Template post migration custom action ID to remove.'),
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe(
            'Launch configuration template ID of the post migration custom action to remove.',
          ),
      }),
    )
    .output(RemoveTemplateActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
