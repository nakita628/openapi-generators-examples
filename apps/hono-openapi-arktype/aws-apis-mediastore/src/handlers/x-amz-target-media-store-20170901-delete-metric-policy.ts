import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PolicyNotFoundExceptionSchema,
  DeleteMetricPolicyOutputSchema,
  DeleteMetricPolicyInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901DeleteMetricPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
  describeRoute({
    operationId: 'DeleteMetricPolicy',
    description:
      "Deletes the metric policy that is associated with the specified container. If there is no metric policy associated with the container, MediaStore doesn't send metrics to CloudWatch.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteMetricPolicyOutputSchema) } },
      },
      '480': {
        description: 'ContainerInUseException',
        content: { 'application/json': { schema: resolver(ContainerInUseExceptionSchema) } },
      },
      '481': {
        description: 'ContainerNotFoundException',
        content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'PolicyNotFoundException',
        content: { 'application/json': { schema: resolver(PolicyNotFoundExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': "'MediaStore_20170901.DeleteMetricPolicy'",
    }),
  ),
  validator('json', DeleteMetricPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
