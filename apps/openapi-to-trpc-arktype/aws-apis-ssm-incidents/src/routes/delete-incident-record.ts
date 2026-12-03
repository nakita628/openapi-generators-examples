import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteIncidentRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteIncidentRecordRouter = t.router({
  postDeleteIncidentRecord: t.procedure
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Amazon Resource Name (ARN) of the incident record you are deleting.'),
      }),
    )
    .output(DeleteIncidentRecordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
