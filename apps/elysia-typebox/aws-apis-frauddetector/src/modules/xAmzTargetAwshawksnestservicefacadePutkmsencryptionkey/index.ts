import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  KmsEncryptionKeyArnSchema,
  PutKMSEncryptionKeyRequestSchema,
  PutKMSEncryptionKeyResultSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadePutkmsencryptionkeyModel } from './model'

export const xAmzTargetAwshawksnestservicefacadePutkmsencryptionkey = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    KmsEncryptionKeyArn: KmsEncryptionKeyArnSchema,
    PutKMSEncryptionKeyRequest: PutKMSEncryptionKeyRequestSchema,
    PutKMSEncryptionKeyResult: PutKMSEncryptionKeyResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.PutKMSEncryptionKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadePutkmsencryptionkeyModel.PutKMSEncryptionKeyHeaders,
    body: 'PutKMSEncryptionKeyRequest',
    response: {
      200: 'PutKMSEncryptionKeyResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector.',
      operationId: 'PutKMSEncryptionKey',
    },
  })
