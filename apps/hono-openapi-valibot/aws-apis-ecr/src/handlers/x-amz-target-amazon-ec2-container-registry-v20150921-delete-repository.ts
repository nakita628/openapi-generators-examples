import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  KmsExceptionSchema,
  DeleteRepositoryResponseSchema,
  DeleteRepositoryRequestSchema,
  RepositoryNotEmptyExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DeleteRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository',
  describeRoute({
    operationId: 'DeleteRepository',
    description:
      'Deletes a repository. If the repository contains images, you must either delete all images in the repository or use the <code>force</code> option to delete the repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteRepositoryResponseSchema) } },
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
        description: 'RepositoryNotFoundException',
        content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'RepositoryNotEmptyException',
        content: { 'application/json': { schema: resolver(RepositoryNotEmptyExceptionSchema) } },
      },
      '484': {
        description: 'KmsException',
        content: { 'application/json': { schema: resolver(KmsExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DeleteRepository'),
    }),
  ),
  validator('json', DeleteRepositoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
