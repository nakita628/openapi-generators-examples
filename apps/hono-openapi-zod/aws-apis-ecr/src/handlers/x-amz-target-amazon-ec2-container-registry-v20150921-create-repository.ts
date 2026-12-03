import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  KmsExceptionSchema,
  LimitExceededExceptionSchema,
  CreateRepositoryResponseSchema,
  CreateRepositoryRequestSchema,
  InvalidTagParameterExceptionSchema,
  TooManyTagsExceptionSchema,
  RepositoryAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921CreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository',
  describeRoute({
    operationId: 'CreateRepository',
    description:
      'Creates a repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Repositories.html">Amazon ECR repositories</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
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
        description: 'KmsException',
        content: { 'application/json': { schema: resolver(KmsExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.CreateRepository'),
    }),
  ),
  validator('json', CreateRepositoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
