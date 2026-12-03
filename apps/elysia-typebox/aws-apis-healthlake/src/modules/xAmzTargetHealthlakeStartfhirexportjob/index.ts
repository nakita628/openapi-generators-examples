import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientTokenStringSchema,
  DatastoreIdSchema,
  EncryptionKeyIDSchema,
  IamRoleArnSchema,
  InternalServerExceptionSchema,
  JobIdSchema,
  JobNameSchema,
  JobStatusSchema,
  OutputDataConfigSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigurationSchema,
  S3UriSchema,
  StartFHIRExportJobRequestSchema,
  StartFHIRExportJobResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetHealthlakeStartfhirexportjobModel } from './model'

export const xAmzTargetHealthlakeStartfhirexportjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientTokenString: ClientTokenStringSchema,
    DatastoreId: DatastoreIdSchema,
    EncryptionKeyID: EncryptionKeyIDSchema,
    IamRoleArn: IamRoleArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    JobId: JobIdSchema,
    JobName: JobNameSchema,
    JobStatus: JobStatusSchema,
    OutputDataConfig: OutputDataConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Configuration: S3ConfigurationSchema,
    S3Uri: S3UriSchema,
    StartFHIRExportJobRequest: StartFHIRExportJobRequestSchema,
    StartFHIRExportJobResponse: StartFHIRExportJobResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=HealthLake.StartFHIRExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetHealthlakeStartfhirexportjobModel.StartFHIRExportJobHeaders,
    body: 'StartFHIRExportJobRequest',
    response: {
      200: 'StartFHIRExportJobResponse',
      480: 'ValidationException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Begins a FHIR export job.',
      operationId: 'StartFHIRExportJob',
    },
  })
