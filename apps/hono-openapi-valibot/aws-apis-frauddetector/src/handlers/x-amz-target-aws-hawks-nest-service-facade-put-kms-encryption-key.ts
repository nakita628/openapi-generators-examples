import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  PutKMSEncryptionKeyResultSchema,
  PutKMSEncryptionKeyRequestSchema,
} from '../components'

export const xAmzTargetAwsHawksNestServiceFacadePutKmsEncryptionKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutKMSEncryptionKey',
  describeRoute({
    operationId: 'PutKMSEncryptionKey',
    description: 'Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutKMSEncryptionKeyResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSHawksNestServiceFacade.PutKMSEncryptionKey'),
    }),
  ),
  validator('json', PutKMSEncryptionKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
