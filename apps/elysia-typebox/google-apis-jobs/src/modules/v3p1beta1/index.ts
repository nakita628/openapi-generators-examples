import { Elysia } from 'elysia'
import {
  ApplicationInfoSchema,
  BatchDeleteJobsRequestSchema,
  BucketRangeSchema,
  BucketizedCountSchema,
  ClientEventSchema,
  CommuteFilterSchema,
  CommuteInfoSchema,
  CompanySchema,
  CompanyDerivedInfoSchema,
  CompensationEntrySchema,
  CompensationFilterSchema,
  CompensationHistogramRequestSchema,
  CompensationHistogramResultSchema,
  CompensationInfoSchema,
  CompensationRangeSchema,
  CreateClientEventRequestSchema,
  CreateCompanyRequestSchema,
  CreateJobRequestSchema,
  CustomAttributeSchema,
  CustomAttributeHistogramRequestSchema,
  CustomAttributeHistogramResultSchema,
  CustomRankingInfoSchema,
  DeviceInfoSchema,
  EmptySchema,
  HistogramFacetsSchema,
  HistogramQuerySchema,
  HistogramQueryResultSchema,
  HistogramResultSchema,
  HistogramResultsSchema,
  JobSchema,
  JobDerivedInfoSchema,
  JobEventSchema,
  JobQuerySchema,
  LatLngSchema,
  ListCompaniesResponseSchema,
  ListJobsResponseSchema,
  LocationSchema,
  LocationFilterSchema,
  MatchingJobSchema,
  MoneySchema,
  NumericBucketingOptionSchema,
  NumericBucketingResultSchema,
  OperationSchema,
  PostalAddressSchema,
  ProcessingOptionsSchema,
  RequestMetadataSchema,
  ResponseMetadataSchema,
  SearchJobsRequestSchema,
  SearchJobsResponseSchema,
  SpellingCorrectionSchema,
  StatusSchema,
  TimeOfDaySchema,
  TimestampRangeSchema,
  UpdateJobRequestSchema,
} from '../../components/schemas'
import { V3p1beta1Model } from './model'

export const v3p1beta1 = new Elysia()
  .model({
    ApplicationInfo: ApplicationInfoSchema,
    BatchDeleteJobsRequest: BatchDeleteJobsRequestSchema,
    BucketRange: BucketRangeSchema,
    BucketizedCount: BucketizedCountSchema,
    ClientEvent: ClientEventSchema,
    CommuteFilter: CommuteFilterSchema,
    CommuteInfo: CommuteInfoSchema,
    Company: CompanySchema,
    CompanyDerivedInfo: CompanyDerivedInfoSchema,
    CompensationEntry: CompensationEntrySchema,
    CompensationFilter: CompensationFilterSchema,
    CompensationHistogramRequest: CompensationHistogramRequestSchema,
    CompensationHistogramResult: CompensationHistogramResultSchema,
    CompensationInfo: CompensationInfoSchema,
    CompensationRange: CompensationRangeSchema,
    CreateClientEventRequest: CreateClientEventRequestSchema,
    CreateCompanyRequest: CreateCompanyRequestSchema,
    CreateJobRequest: CreateJobRequestSchema,
    CustomAttribute: CustomAttributeSchema,
    CustomAttributeHistogramRequest: CustomAttributeHistogramRequestSchema,
    CustomAttributeHistogramResult: CustomAttributeHistogramResultSchema,
    CustomRankingInfo: CustomRankingInfoSchema,
    DeviceInfo: DeviceInfoSchema,
    Empty: EmptySchema,
    HistogramFacets: HistogramFacetsSchema,
    HistogramQuery: HistogramQuerySchema,
    HistogramQueryResult: HistogramQueryResultSchema,
    HistogramResult: HistogramResultSchema,
    HistogramResults: HistogramResultsSchema,
    Job: JobSchema,
    JobDerivedInfo: JobDerivedInfoSchema,
    JobEvent: JobEventSchema,
    JobQuery: JobQuerySchema,
    LatLng: LatLngSchema,
    ListCompaniesResponse: ListCompaniesResponseSchema,
    ListJobsResponse: ListJobsResponseSchema,
    Location: LocationSchema,
    LocationFilter: LocationFilterSchema,
    MatchingJob: MatchingJobSchema,
    Money: MoneySchema,
    NumericBucketingOption: NumericBucketingOptionSchema,
    NumericBucketingResult: NumericBucketingResultSchema,
    Operation: OperationSchema,
    PostalAddress: PostalAddressSchema,
    ProcessingOptions: ProcessingOptionsSchema,
    RequestMetadata: RequestMetadataSchema,
    ResponseMetadata: ResponseMetadataSchema,
    SearchJobsRequest: SearchJobsRequestSchema,
    SearchJobsResponse: SearchJobsResponseSchema,
    SpellingCorrection: SpellingCorrectionSchema,
    Status: StatusSchema,
    TimeOfDay: TimeOfDaySchema,
    TimestampRange: TimestampRangeSchema,
    UpdateJobRequest: UpdateJobRequestSchema,
  })
  .get('/v3p1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsOperationsGetParams,
    query: V3p1beta1Model.jobsProjectsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'jobs.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .delete('/v3p1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsJobsDeleteParams,
    query: V3p1beta1Model.jobsProjectsJobsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes the specified job. Typically, the job becomes unsearchable within 10 seconds, but it may take up to 5 minutes.',
      operationId: 'jobs.projects.jobs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .patch('/v3p1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsJobsPatchParams,
    query: V3p1beta1Model.jobsProjectsJobsPatchQuery,
    body: 'UpdateJobRequest',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Updates specified job. Typically, updated contents become visible in search results within 10 seconds, but it may take up to 5 minutes.',
      operationId: 'jobs.projects.jobs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .post('/v3p1beta1/:parent/clientEvents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsClientEventsCreateParams,
    query: V3p1beta1Model.jobsProjectsClientEventsCreateQuery,
    body: 'CreateClientEventRequest',
    response: { 200: 'ClientEvent' },
    detail: {
      tags: ['projects'],
      description:
        "Report events issued when end user interacts with customer's application that uses Cloud Talent Solution. You may inspect the created events in [self service tools](https://console.cloud.google.com/talent-solution/overview). [Learn more](https://cloud.google.com/talent-solution/docs/management-tools) about self service tools.",
      operationId: 'jobs.projects.clientEvents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .get('/v3p1beta1/:parent/companies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsCompaniesListParams,
    query: V3p1beta1Model.jobsProjectsCompaniesListQuery,
    response: { 200: 'ListCompaniesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all companies associated with the service account.',
      operationId: 'jobs.projects.companies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .post('/v3p1beta1/:parent/companies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsCompaniesCreateParams,
    query: V3p1beta1Model.jobsProjectsCompaniesCreateQuery,
    body: 'CreateCompanyRequest',
    response: { 200: 'Company' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new company entity.',
      operationId: 'jobs.projects.companies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .get('/v3p1beta1/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsJobsListParams,
    query: V3p1beta1Model.jobsProjectsJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists jobs by filter.',
      operationId: 'jobs.projects.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .post('/v3p1beta1/:parent/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsJobsCreateParams,
    query: V3p1beta1Model.jobsProjectsJobsCreateQuery,
    body: 'CreateJobRequest',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new job. Typically, the job becomes searchable within 10 seconds, but it may take up to 5 minutes.',
      operationId: 'jobs.projects.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .post('/v3p1beta1/:parent/jobs:batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsJobsBatchDeleteParams,
    query: V3p1beta1Model.jobsProjectsJobsBatchDeleteQuery,
    body: 'BatchDeleteJobsRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a list of Jobs by filter.',
      operationId: 'jobs.projects.jobs.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .post('/v3p1beta1/:parent/jobs:search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsJobsSearchParams,
    query: V3p1beta1Model.jobsProjectsJobsSearchQuery,
    body: 'SearchJobsRequest',
    response: { 200: 'SearchJobsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Searches for jobs using the provided SearchJobsRequest. This call constrains the visibility of jobs present in the database, and only returns jobs that the caller has permission to search against.',
      operationId: 'jobs.projects.jobs.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
  .post('/v3p1beta1/:parent/jobs:searchForAlert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3p1beta1Model.jobsProjectsJobsSearchForAlertParams,
    query: V3p1beta1Model.jobsProjectsJobsSearchForAlertQuery,
    body: 'SearchJobsRequest',
    response: { 200: 'SearchJobsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Searches for jobs using the provided SearchJobsRequest. This API call is intended for the use case of targeting passive job seekers (for example, job seekers who have signed up to receive email alerts about potential job opportunities), and has different algorithmic adjustments that are targeted to passive job seekers. This call constrains the visibility of jobs present in the database, and only returns jobs the caller has permission to search against.',
      operationId: 'jobs.projects.jobs.searchForAlert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/jobs'],
          Oauth2c: ['https://www.googleapis.com/auth/jobs'],
        },
      ],
    },
  })
