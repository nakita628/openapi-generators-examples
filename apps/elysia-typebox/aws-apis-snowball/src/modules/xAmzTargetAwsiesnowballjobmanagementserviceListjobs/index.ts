import { Elysia } from 'elysia'
import {
  BooleanSchema,
  InvalidNextTokenExceptionSchema,
  JobListEntrySchema,
  JobListEntryListSchema,
  JobStateSchema,
  JobTypeSchema,
  ListJobsRequestSchema,
  ListJobsResultSchema,
  ListLimitSchema,
  SnowballTypeSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceListjobsModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceListjobs = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    JobListEntry: JobListEntrySchema,
    JobListEntryList: JobListEntryListSchema,
    JobState: JobStateSchema,
    JobType: JobTypeSchema,
    ListJobsRequest: ListJobsRequestSchema,
    ListJobsResult: ListJobsResultSchema,
    ListLimit: ListLimitSchema,
    SnowballType: SnowballTypeSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsiesnowballjobmanagementserviceListjobsModel.ListJobsQuery,
      headers: XAmzTargetAwsiesnowballjobmanagementserviceListjobsModel.ListJobsHeaders,
      body: 'ListJobsRequest',
      response: { 200: 'ListJobsResult', 480: 'InvalidNextTokenException' },
      detail: {
        tags: [],
        description:
          "Returns an array of <code>JobListEntry</code> objects of the specified length. Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. Calling this API action in one of the US regions will return jobs from the list of all jobs associated with this account in all US regions.",
        operationId: 'ListJobs',
      },
    },
  )
