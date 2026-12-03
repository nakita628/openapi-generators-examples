import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidClusterStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  InvalidARNFaultSchema,
  UntagResourceResponseSchema,
  UntagResourceRequestSchema,
  TagNotFoundFaultSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Removes the association of tags from a DAX resource. You can call <code>UntagResource</code> up to 5 times per second, per account. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: { 'application/json': { schema: resolver(ClusterNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidARNFault',
        content: { 'application/json': { schema: resolver(InvalidARNFaultSchema) } },
      },
      '482': {
        description: 'TagNotFoundFault',
        content: { 'application/json': { schema: resolver(TagNotFoundFaultSchema) } },
      },
      '483': {
        description: 'InvalidClusterStateFault',
        content: { 'application/json': { schema: resolver(InvalidClusterStateFaultSchema) } },
      },
      '484': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
      '485': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '486': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AmazonDAXV3.UntagResource'),
    }),
  ),
  validator('json', UntagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
