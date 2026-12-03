import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetIncidentRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const getIncidentRecordArnRouter = t.router({
  getGetIncidentRecordArn: t.procedure
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetIncidentRecordOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
