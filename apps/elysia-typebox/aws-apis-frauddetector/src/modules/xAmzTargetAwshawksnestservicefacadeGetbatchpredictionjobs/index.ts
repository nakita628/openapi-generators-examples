import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AsyncJobStatusSchema,
  BatchPredictionSchema,
  BatchPredictionListSchema,
  GetBatchPredictionJobsRequestSchema,
  GetBatchPredictionJobsResultSchema,
  Integer2Schema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  BatchPredictionsMaxPageSizeSchema,
  FloatVersionStringSchema,
  FraudDetectorArnSchema,
  IamRoleArnSchema,
  IdentifierSchema,
  S3BucketLocationSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetbatchpredictionjobsModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetbatchpredictionjobs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AsyncJobStatus: AsyncJobStatusSchema,
    BatchPrediction: BatchPredictionSchema,
    BatchPredictionList: BatchPredictionListSchema,
    GetBatchPredictionJobsRequest: GetBatchPredictionJobsRequestSchema,
    GetBatchPredictionJobsResult: GetBatchPredictionJobsResultSchema,
    Integer2: Integer2Schema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    BatchPredictionsMaxPageSize: BatchPredictionsMaxPageSizeSchema,
    FloatVersionString: FloatVersionStringSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    IamRoleArn: IamRoleArnSchema,
    Identifier: IdentifierSchema,
    S3BucketLocation: S3BucketLocationSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchPredictionJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwshawksnestservicefacadeGetbatchpredictionjobsModel.GetBatchPredictionJobsQuery,
      headers:
        XAmzTargetAwshawksnestservicefacadeGetbatchpredictionjobsModel.GetBatchPredictionJobsHeaders,
      body: 'GetBatchPredictionJobsRequest',
      response: {
        200: 'GetBatchPredictionJobsResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A null pagination token fetches the records from the beginning.',
        operationId: 'GetBatchPredictionJobs',
      },
    },
  )
