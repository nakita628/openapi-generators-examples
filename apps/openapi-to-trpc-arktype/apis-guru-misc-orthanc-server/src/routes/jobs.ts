import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type('unknown').describe(
        'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('JSON object detailing the job'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdCancel: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('Empty JSON object in the case of a success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdPause: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('Empty JSON object in the case of a success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdResubmit: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('Empty JSON object in the case of a success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsIdResume: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('Empty JSON object in the case of a success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsIdKey: t.procedure.input(type({ id: 'string', key: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
