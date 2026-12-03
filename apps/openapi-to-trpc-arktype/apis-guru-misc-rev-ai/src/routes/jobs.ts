import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JobSchema, SubmitJobMediaUrlOptionsSchema, TranscriptSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(type({ 'limit?': 'number.integer', 'starting_after?': 'string' }))
    .output(type(JobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(SubmitJobMediaUrlOptionsSchema)
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsId: t.procedure
    .input(type({ id: 'string' }))
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsIdCaptions: t.procedure
    .input(type({ id: 'string', 'speaker_channel?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsIdTranscript: t.procedure
    .input(type({ id: 'string' }))
    .output(TranscriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
