import { Elysia } from 'elysia'
import {
  DatastoreIdSchema,
  DescribeFHIRImportJobRequestSchema,
  DescribeFHIRImportJobResponseSchema,
  EncryptionKeyIDSchema,
  IamRoleArnSchema,
  ImportJobPropertiesSchema,
  InputDataConfigSchema,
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
import { XAmzTargetHealthlakeDescribefhirimportjobModel } from './model'

export const xAmzTargetHealthlakeDescribefhirimportjob = new Elysia()
  .model({
    DatastoreId: DatastoreIdSchema,
    DescribeFHIRImportJobRequest: DescribeFHIRImportJobRequestSchema,
    DescribeFHIRImportJobResponse: DescribeFHIRImportJobResponseSchema,
    EncryptionKeyID: EncryptionKeyIDSchema,
    IamRoleArn: IamRoleArnSchema,
    ImportJobProperties: ImportJobPropertiesSchema,
    InputDataConfig: InputDataConfigSchema,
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
  .post('/#X-Amz-Target=HealthLake.DescribeFHIRImportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetHealthlakeDescribefhirimportjobModel.DescribeFHIRImportJobHeaders,
    body: 'DescribeFHIRImportJobRequest',
    response: {
      200: 'DescribeFHIRImportJobResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Displays the properties of a FHIR import job, including the ID, ARN, name, and the status of the job. ',
      operationId: 'DescribeFHIRImportJob',
    },
  })
