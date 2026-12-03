import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ArnSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  IdempotentParameterMismatchExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  ServiceUnavailableExceptionSchema,
  CreateWorldExportJobResponseSchema,
} from '../components'

export const createWorldExportJobHandler = new Hono().post(
  '/createWorldExportJob',
  describeRoute({
    operationId: 'CreateWorldExportJob',
    description: 'Creates a world export job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorldExportJobResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '485': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'clientRequestToken?': type('string')
        .and(/[a-zA-Z0-9_\-=]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      worlds: type(type(ArnSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('A list of Amazon Resource Names (arns) that correspond to worlds to export.'),
      outputLocation: type({
        's3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The S3 bucket for output.'),
        ),
        's3Prefix?': type(S3KeySchema).and(
          type('unknown').describe(
            'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
          ),
        ),
      }).describe('The output location.'),
      iamRole: type('string')
        .and(/arn:aws:iam::\w+:role\/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the world export job.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
