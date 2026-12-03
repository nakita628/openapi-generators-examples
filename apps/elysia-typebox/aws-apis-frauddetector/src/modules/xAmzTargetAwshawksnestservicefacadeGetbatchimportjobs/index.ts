import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AsyncJobStatusSchema,
  BatchImportSchema,
  BatchImportListSchema,
  GetBatchImportJobsRequestSchema,
  GetBatchImportJobsResultSchema,
  Integer2Schema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  BatchImportsMaxPageSizeSchema,
  FraudDetectorArnSchema,
  IamRoleArnSchema,
  IdentifierSchema,
  S3BucketLocationSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetbatchimportjobsModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetbatchimportjobs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AsyncJobStatus: AsyncJobStatusSchema,
    BatchImport: BatchImportSchema,
    BatchImportList: BatchImportListSchema,
    GetBatchImportJobsRequest: GetBatchImportJobsRequestSchema,
    GetBatchImportJobsResult: GetBatchImportJobsResultSchema,
    Integer2: Integer2Schema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    BatchImportsMaxPageSize: BatchImportsMaxPageSizeSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    IamRoleArn: IamRoleArnSchema,
    Identifier: IdentifierSchema,
    S3BucketLocation: S3BucketLocationSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchImportJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwshawksnestservicefacadeGetbatchimportjobsModel.GetBatchImportJobsQuery,
      headers: XAmzTargetAwshawksnestservicefacadeGetbatchimportjobsModel.GetBatchImportJobsHeaders,
      body: 'GetBatchImportJobsRequest',
      response: {
        200: 'GetBatchImportJobsResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Gets all batch import jobs or a specific job of the specified ID. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 50 records per page. If you provide a <code>maxResults</code>, the value must be between 1 and 50. To get the next page results, provide the pagination token from the <code>GetBatchImportJobsResponse</code> as part of your request. A null pagination token fetches the records from the beginning.',
        operationId: 'GetBatchImportJobs',
      },
    },
  )
