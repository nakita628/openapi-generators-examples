import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientTokenStringSchema,
  DatastoreIdSchema,
  EncryptionKeyIDSchema,
  IamRoleArnSchema,
  InputDataConfigSchema,
  InternalServerExceptionSchema,
  JobIdSchema,
  JobNameSchema,
  JobStatusSchema,
  OutputDataConfigSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigurationSchema,
  S3UriSchema,
  StartFHIRImportJobRequestSchema,
  StartFHIRImportJobResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetHealthlakeStartfhirimportjobModel } from './model'

export const xAmzTargetHealthlakeStartfhirimportjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientTokenString: ClientTokenStringSchema,
    DatastoreId: DatastoreIdSchema,
    EncryptionKeyID: EncryptionKeyIDSchema,
    IamRoleArn: IamRoleArnSchema,
    InputDataConfig: InputDataConfigSchema,
    InternalServerException: InternalServerExceptionSchema,
    JobId: JobIdSchema,
    JobName: JobNameSchema,
    JobStatus: JobStatusSchema,
    OutputDataConfig: OutputDataConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Configuration: S3ConfigurationSchema,
    S3Uri: S3UriSchema,
    StartFHIRImportJobRequest: StartFHIRImportJobRequestSchema,
    StartFHIRImportJobResponse: StartFHIRImportJobResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=HealthLake.StartFHIRImportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetHealthlakeStartfhirimportjobModel.StartFHIRImportJobHeaders,
    body: 'StartFHIRImportJobRequest',
    response: {
      200: 'StartFHIRImportJobResponse',
      480: 'ValidationException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Begins a FHIR Import job.',
      operationId: 'StartFHIRImportJob',
    },
  })
