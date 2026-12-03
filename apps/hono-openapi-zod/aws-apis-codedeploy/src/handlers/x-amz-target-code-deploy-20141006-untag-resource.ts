import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagRequiredExceptionSchema,
  ApplicationDoesNotExistExceptionSchema,
  DeploymentConfigDoesNotExistExceptionSchema,
  InvalidTagsToAddExceptionSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  ArnNotSupportedExceptionSchema,
  InvalidArnExceptionSchema,
  ResourceArnRequiredExceptionSchema,
  UntagResourceOutputSchema,
  UntagResourceInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      ' Disassociates a resource from a list of tags. The resource is identified by the <code>ResourceArn</code> input parameter. The tags are identified by the list of keys in the <code>TagKeys</code> input parameter. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceOutputSchema) } },
      },
      '480': {
        description: 'ResourceArnRequiredException',
        content: { 'application/json': { schema: resolver(ResourceArnRequiredExceptionSchema) } },
      },
      '481': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApplicationDoesNotExistExceptionSchema) },
        },
      },
      '482': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigDoesNotExistExceptionSchema) },
        },
      },
      '484': {
        description: 'TagRequiredException',
        content: { 'application/json': { schema: resolver(TagRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidTagsToAddException',
        content: { 'application/json': { schema: resolver(InvalidTagsToAddExceptionSchema) } },
      },
      '486': {
        description: 'ArnNotSupportedException',
        content: { 'application/json': { schema: resolver(ArnNotSupportedExceptionSchema) } },
      },
      '487': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.UntagResource'),
    }),
  ),
  validator('json', UntagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
