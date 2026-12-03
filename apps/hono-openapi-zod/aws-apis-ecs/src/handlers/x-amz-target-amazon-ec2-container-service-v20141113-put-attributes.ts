import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  TargetNotFoundExceptionSchema,
  PutAttributesResponseSchema,
  PutAttributesRequestSchema,
  AttributeLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAttributes',
  describeRoute({
    operationId: 'PutAttributes',
    description:
      'Create or update an attribute on an Amazon ECS resource. If the attribute doesn\'t exist, it\'s created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use <a>DeleteAttributes</a>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutAttributesResponseSchema) } },
      },
      '480': {
        description: 'ClusterNotFoundException',
        content: { 'application/json': { schema: resolver(ClusterNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'TargetNotFoundException',
        content: { 'application/json': { schema: resolver(TargetNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AttributeLimitExceededException',
        content: {
          'application/json': { schema: resolver(AttributeLimitExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonEC2ContainerServiceV20141113.PutAttributes'),
    }),
  ),
  validator('json', PutAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
