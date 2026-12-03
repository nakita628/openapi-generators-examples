import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
  ArnNotSupportedExceptionSchema,
  InvalidArnExceptionSchema,
  ResourceArnRequiredExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      ' Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceOutputSchema) } },
      },
      '480': {
        description: 'ArnNotSupportedException',
        content: { 'application/json': { schema: resolver(ArnNotSupportedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
      },
      '482': {
        description: 'ResourceArnRequiredException',
        content: { 'application/json': { schema: resolver(ResourceArnRequiredExceptionSchema) } },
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
      'x-amz-target': "'CodeDeploy_20141006.ListTagsForResource'",
    }),
  ),
  validator('json', ListTagsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
