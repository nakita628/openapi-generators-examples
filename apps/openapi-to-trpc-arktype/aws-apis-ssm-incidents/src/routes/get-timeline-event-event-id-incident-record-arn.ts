import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetTimelineEventOutputSchema } from '../components'

const t = initTRPC.create()

export const getTimelineEventEventIdIncidentRecordArnRouter = t.router({
  getGetTimelineEventEventIdIncidentRecordArn: t.procedure
    .input(
      type({
        eventId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetTimelineEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
