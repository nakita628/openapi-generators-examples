import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  CreateRepositoryResponseSchema,
  CreateRepositoryRequestSchema,
  InvalidTagParameterExceptionSchema,
  TooManyTagsExceptionSchema,
  RepositoryAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceCreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.CreateRepository',
  describeRoute({
    operationId: 'CreateRepository',
    description:
      'Creates a repository in a public registry. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Repositories.html">Amazon ECR repositories</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateRepositoryResponseSchema) } },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InvalidTagParameterException',
        content: { 'application/json': { schema: resolver(InvalidTagParameterExceptionSchema) } },
      },
      '483': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '484': {
        description: 'RepositoryAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(RepositoryAlreadyExistsExceptionSchema) },
        },
      },
      '485': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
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
      'x-amz-target': v.literal('SpencerFrontendService.CreateRepository'),
    }),
  ),
  validator('json', CreateRepositoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
