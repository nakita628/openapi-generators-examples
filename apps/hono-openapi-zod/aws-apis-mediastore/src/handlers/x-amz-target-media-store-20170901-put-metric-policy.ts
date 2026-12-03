import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PutMetricPolicyOutputSchema,
  PutMetricPolicyInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901PutMetricPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
  describeRoute({
    operationId: 'PutMetricPolicy',
    description:
      'The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutMetricPolicyOutputSchema) } },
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
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('MediaStore_20170901.PutMetricPolicy'),
    }),
  ),
  validator('json', PutMetricPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
