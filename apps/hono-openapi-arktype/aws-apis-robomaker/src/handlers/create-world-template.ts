import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  CreateWorldTemplateResponseSchema,
} from '../components'

export const createWorldTemplateHandler = new Hono().post(
  '/createWorldTemplate',
  describeRoute({
    operationId: 'CreateWorldTemplate',
    description: 'Creates a world template.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorldTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'name?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the world template.'),
      'templateBody?': type('string')
        .and(/[\S\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        )
        .describe('The world template body.'),
      'templateLocation?': type({
        's3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket name.'),
        ),
        's3Key?': type(S3KeySchema).and(
          type('unknown').describe('The list of S3 keys identifying the data source files.'),
        ),
      }).describe('Information about a template location.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the world template.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
