import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateReplicationSetOutputSchema,
  InternalServerExceptionSchema,
  RegionMapInputValueSchema,
  ServiceQuotaExceededExceptionSchema,
  SseKmsKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreatereplicationsetModel } from './model'

export const createreplicationset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateReplicationSetOutput: CreateReplicationSetOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    RegionMapInputValue: RegionMapInputValueSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    SseKmsKey: SseKmsKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/createReplicationSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatereplicationsetModel.CreateReplicationSetHeaders,
    body: CreatereplicationsetModel.CreateReplicationSetBody,
    response: {
      201: 'CreateReplicationSetOutput',
      480: 'ServiceQuotaExceededException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'A replication set replicates and encrypts your data to the provided Regions with the provided KMS key. ',
      operationId: 'CreateReplicationSet',
    },
  })
