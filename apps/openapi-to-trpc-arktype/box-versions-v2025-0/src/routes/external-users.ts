import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExternalUsersSubmitDeleteJobRequestSchema,
  ExternalUsersSubmitDeleteJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const externalUsersRouter = t.router({
  postExternalUsersSubmitDeleteJob: t.procedure
    .input(ExternalUsersSubmitDeleteJobRequestSchema)
    .output(ExternalUsersSubmitDeleteJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
