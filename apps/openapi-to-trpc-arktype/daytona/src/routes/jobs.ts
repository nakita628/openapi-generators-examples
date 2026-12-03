import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobSchema,
  JobStatusSchema,
  PaginatedJobsSchema,
  PollJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      type({
        'page?': 'number >= 1',
        'limit?': 'number >= 1 & number <= 200',
        'status?': JobStatusSchema,
        'offset?': 'number',
      }),
    )
    .output(PaginatedJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPoll: t.procedure
    .input(type({ 'timeout?': 'number', 'limit?': 'number' }))
    .output(PollJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
    .input(type({ jobId: 'string' }))
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsJobIdStatus: t.procedure
    .input(
      type({
        jobId: 'string',
        status: JobStatusSchema.describe('The new status of the job'),
        'errorMessage?': type('string').describe('Error message if the job failed'),
        'resultMetadata?': type('string').describe('Result metadata for the job'),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
