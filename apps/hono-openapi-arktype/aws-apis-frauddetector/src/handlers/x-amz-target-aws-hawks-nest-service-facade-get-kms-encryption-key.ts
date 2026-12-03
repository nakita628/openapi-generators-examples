import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetKMSEncryptionKeyResultSchema,
} from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeGetKmsEncryptionKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetKMSEncryptionKey',
  describeRoute({
    operationId: 'GetKMSEncryptionKey',
    description:
      'Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetKMSEncryptionKeyResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetKMSEncryptionKey'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
