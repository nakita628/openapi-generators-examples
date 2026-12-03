import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MediaStore_20170901.PutMetricPolicy'),
    }),
  ),
  validator('json', PutMetricPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
