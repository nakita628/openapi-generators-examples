import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const OperationListJobsActionListJobsRouter = t.router({
  getOperationListJobsActionListJobs: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListJobs'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        'MaxJobs?': type('number.integer').describe(
          'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
        ),
        'Marker?': type('string').describe(
          'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
        ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'ListJobs'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationListJobsActionListJobs: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListJobs'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        'MaxJobs?': 'string',
        'Marker?': 'string',
        Operation: "'ListJobs'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
