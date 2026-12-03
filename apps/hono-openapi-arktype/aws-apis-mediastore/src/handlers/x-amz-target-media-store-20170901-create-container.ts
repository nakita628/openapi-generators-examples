import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateContainerOutputSchema,
  CreateContainerInputSchema,
  ContainerInUseExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServerErrorSchema,
} from '../components'

export const xAmzTargetMediaStore20170901CreateContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
  describeRoute({
    operationId: 'CreateContainer',
    description:
      'Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateContainerOutputSchema) } },
      },
      '480': {
        description: 'ContainerInUseException',
        content: { 'application/json': { schema: resolver(ContainerInUseExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'MediaStore_20170901.CreateContainer'",
    }),
  ),
  validator('json', CreateContainerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
