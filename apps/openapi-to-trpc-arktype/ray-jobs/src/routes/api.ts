import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JobDetailsSchema, JobSubmitRequestSchema, JobSubmitResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiVersion: t.procedure
    .output(
      type({
        'version?': type('string').describe(
          'The version of the Ray Jobs API running on the server.',
        ),
        'ray_version?': type('string').describe('The version of Ray running on the server.'),
        'ray_commit?': type('string').describe('The commit of Ray running on the server.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure.output(type(JobDetailsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiJobs: t.procedure
    .input(JobSubmitRequestSchema)
    .output(JobSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionId: t.procedure
    .input(type({ submission_id: 'string' }))
    .output(JobDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsSubmissionId: t.procedure
    .input(type({ submission_id: 'string' }))
    .output(type({ 'deleted?': type('boolean').describe('Whether the job was deleted.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsSubmissionIdStop: t.procedure
    .input(type({ submission_id: 'string' }))
    .output(type({ 'stopped?': type('boolean').describe('Whether the job was stopped.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogs: t.procedure
    .input(type({ submission_id: 'string' }))
    .output(type({ 'logs?': type('string').describe('The logs of the job.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogsTail: t.procedure.input(type({ submission_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
