import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobCreateDtoSchema,
  QueueCommandSchema,
  QueueNameSchema,
  QueueResponseLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure.output(QueuesResponseLegacyDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJobs: t.procedure.input(JobCreateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsName: t.procedure
    .input(
      type({
        name: QueueNameSchema,
        command: QueueCommandSchema,
        'force?': type('boolean').describe('Force the command execution (if applicable)'),
      }),
    )
    .output(QueueResponseLegacyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
