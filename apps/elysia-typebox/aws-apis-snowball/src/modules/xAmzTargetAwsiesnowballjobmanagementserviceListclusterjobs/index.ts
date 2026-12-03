import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ClusterIdSchema,
  InvalidNextTokenExceptionSchema,
  InvalidResourceExceptionSchema,
  JobListEntrySchema,
  JobListEntryListSchema,
  JobStateSchema,
  JobTypeSchema,
  ListClusterJobsRequestSchema,
  ListClusterJobsResultSchema,
  ListLimitSchema,
  SnowballTypeSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceListclusterjobsModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceListclusterjobs = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ClusterId: ClusterIdSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JobListEntry: JobListEntrySchema,
    JobListEntryList: JobListEntryListSchema,
    JobState: JobStateSchema,
    JobType: JobTypeSchema,
    ListClusterJobsRequest: ListClusterJobsRequestSchema,
    ListClusterJobsResult: ListClusterJobsResultSchema,
    ListLimit: ListLimitSchema,
    SnowballType: SnowballTypeSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsiesnowballjobmanagementserviceListclusterjobsModel.ListClusterJobsQuery,
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceListclusterjobsModel.ListClusterJobsHeaders,
      body: 'ListClusterJobsRequest',
      response: {
        200: 'ListClusterJobsResult',
        480: 'InvalidResourceException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          "Returns an array of <code>JobListEntry</code> objects of the specified length. Each <code>JobListEntry</code> object is for a job in the specified cluster and contains a job's state, a job's ID, and other information.",
        operationId: 'ListClusterJobs',
      },
    },
  )
