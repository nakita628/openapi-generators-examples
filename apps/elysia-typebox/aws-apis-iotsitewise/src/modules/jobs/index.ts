import { Elysia } from 'elysia'
import {
  ARNSchema,
  BucketSchema,
  ColumnNameSchema,
  ColumnNamesSchema,
  ConflictingOperationExceptionSchema,
  CreateBulkImportJobResponseSchema,
  CsvSchema,
  DescribeBulkImportJobResponseSchema,
  ErrorReportLocationSchema,
  FileSchema,
  FileFormatSchema,
  FilesSchema,
  IDSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  JobConfigurationSchema,
  JobStatusSchema,
  JobSummariesSchema,
  JobSummarySchema,
  LimitExceededExceptionSchema,
  ListBulkImportJobsResponseSchema,
  NameSchema,
  NextTokenSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    ARN: ARNSchema,
    Bucket: BucketSchema,
    ColumnName: ColumnNameSchema,
    ColumnNames: ColumnNamesSchema,
    ConflictingOperationException: ConflictingOperationExceptionSchema,
    CreateBulkImportJobResponse: CreateBulkImportJobResponseSchema,
    Csv: CsvSchema,
    DescribeBulkImportJobResponse: DescribeBulkImportJobResponseSchema,
    ErrorReportLocation: ErrorReportLocationSchema,
    File: FileSchema,
    FileFormat: FileFormatSchema,
    Files: FilesSchema,
    ID: IDSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobConfiguration: JobConfigurationSchema,
    JobStatus: JobStatusSchema,
    JobSummaries: JobSummariesSchema,
    JobSummary: JobSummarySchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListBulkImportJobsResponse: ListBulkImportJobsResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: JobsModel.ListBulkImportJobsQuery,
    headers: JobsModel.ListBulkImportJobsHeaders,
    response: {
      200: 'ListBulkImportJobsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a paginated list of bulk import job requests. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/ListBulkImportJobs.html">List bulk import jobs (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      operationId: 'ListBulkImportJobs',
    },
  })
  .post('/jobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.CreateBulkImportJobHeaders,
    body: JobsModel.CreateBulkImportJobBody,
    response: {
      202: 'CreateBulkImportJobResponse',
      480: 'InvalidRequestException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'InternalFailureException',
      484: 'ThrottlingException',
      485: 'LimitExceededException',
      486: 'ConflictingOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/CreateBulkImportJob.html">Create a bulk import job (CLI)</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <important> <p>You must enable IoT SiteWise to export data to Amazon S3 before you create a bulk import job. For more information about how to configure storage settings, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_PutStorageConfiguration.html">PutStorageConfiguration</a>.</p> </important>',
      operationId: 'CreateBulkImportJob',
    },
  })
  .get('/jobs/:jobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DescribeBulkImportJobParams,
    headers: JobsModel.DescribeBulkImportJobHeaders,
    response: {
      200: 'DescribeBulkImportJobResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about a bulk import job request. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/DescribeBulkImportJob.html">Describe a bulk import job (CLI)</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
      operationId: 'DescribeBulkImportJob',
    },
  })
