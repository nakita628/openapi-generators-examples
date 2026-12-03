import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DatastoreIdSchema,
  JobNameSchema,
  JobStatusSchema,
  ListFHIRExportJobsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeListFHIRExportJobsRouter = t.router({
  postXAmzTargetHealthLakeListFHIRExportJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        DatastoreId: type(DatastoreIdSchema).and(
          type('unknown').describe(
            ' This parameter limits the response to the export job with the specified Data Store ID. ',
          ),
        ),
        'JobName?': type(JobNameSchema).and(
          type('unknown').describe(
            ' This parameter limits the response to the export job with the specified job name. ',
          ),
        ),
        'JobStatus?': type(JobStatusSchema).and(
          type('unknown').describe(
            ' This parameter limits the response to the export jobs with the specified job status. ',
          ),
        ),
        'SubmittedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
          ),
        ),
        'SubmittedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
          ),
        ),
      }),
    )
    .output(ListFHIRExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
