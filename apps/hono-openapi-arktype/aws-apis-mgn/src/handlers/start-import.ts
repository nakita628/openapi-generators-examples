import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  StartImportResponseSchema,
  S3BucketNameSchema,
  AccountIDSchema,
  S3KeySchema,
} from '../components'

export const startImportHandler = new Hono().post(
  '/StartImport',
  describeRoute({
    operationId: 'StartImport',
    description: 'Start import.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartImportResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Start import request client token.'),
      s3BucketSource: type({
        's3Bucket?': type(S3BucketNameSchema).and(
          type('unknown').describe('S3 bucket source s3 bucket.'),
        ),
        's3BucketOwner?': type(AccountIDSchema).and(
          type('unknown').describe('S3 bucket source s3 bucket owner.'),
        ),
        's3Key?': type(S3KeySchema).and(type('unknown').describe('S3 bucket source s3 key.')),
      }).describe('S3 bucket source.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
