import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

const t = initTRPC.create()

export const potentiallyUndefinedFormDataRouter = t.router({
  postPotentiallyUndefinedFormData: t.procedure
    .input(
      type(type(ApplicationApprovedEventSchema).and({ event_type: "'application_approved'" })).or(
        type(ApplicationDeniedEventSchema).and({ event_type: "'application_denied'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
