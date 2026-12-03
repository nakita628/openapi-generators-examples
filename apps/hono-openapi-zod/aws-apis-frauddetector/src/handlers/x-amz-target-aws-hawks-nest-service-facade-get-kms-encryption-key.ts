import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetKMSEncryptionKey'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
