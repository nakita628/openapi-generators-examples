import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetKMSEncryptionKeyResultSchema,
  InternalServerExceptionSchema,
  KMSKeySchema,
  KmsEncryptionKeyArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetkmsencryptionkeyModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetkmsencryptionkey = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetKMSEncryptionKeyResult: GetKMSEncryptionKeyResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    KMSKey: KMSKeySchema,
    KmsEncryptionKeyArn: KmsEncryptionKeyArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.GetKMSEncryptionKey', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeGetkmsencryptionkeyModel.GetKMSEncryptionKeyHeaders,
    response: {
      200: 'GetKMSEncryptionKeyResult',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector.',
      operationId: 'GetKMSEncryptionKey',
    },
  })
