import { Elysia } from 'elysia'
import {
  DatastoreIdSchema,
  DescribeFHIRExportJobRequestSchema,
  DescribeFHIRExportJobResponseSchema,
  EncryptionKeyIDSchema,
  ExportJobPropertiesSchema,
  IamRoleArnSchema,
  InternalServerExceptionSchema,
  JobIdSchema,
  JobNameSchema,
  JobStatusSchema,
  MessageSchema,
  OutputDataConfigSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigurationSchema,
  S3UriSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetHealthlakeDescribefhirexportjobModel } from './model'

export const xAmzTargetHealthlakeDescribefhirexportjob = new Elysia()
  .model({
    DatastoreId: DatastoreIdSchema,
    DescribeFHIRExportJobRequest: DescribeFHIRExportJobRequestSchema,
    DescribeFHIRExportJobResponse: DescribeFHIRExportJobResponseSchema,
    EncryptionKeyID: EncryptionKeyIDSchema,
    ExportJobProperties: ExportJobPropertiesSchema,
    IamRoleArn: IamRoleArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    JobId: JobIdSchema,
    JobName: JobNameSchema,
    JobStatus: JobStatusSchema,
    Message: MessageSchema,
    OutputDataConfig: OutputDataConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Configuration: S3ConfigurationSchema,
    S3Uri: S3UriSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=HealthLake.DescribeFHIRExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetHealthlakeDescribefhirexportjobModel.DescribeFHIRExportJobHeaders,
    body: 'DescribeFHIRExportJobRequest',
    response: {
      200: 'DescribeFHIRExportJobResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Displays the properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
      operationId: 'DescribeFHIRExportJob',
    },
  })
