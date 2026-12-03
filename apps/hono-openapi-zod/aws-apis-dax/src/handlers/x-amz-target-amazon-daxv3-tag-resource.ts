import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidClusterStateFaultSchema,
  TagQuotaPerResourceExceededSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  InvalidARNFaultSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Associates a set of tags with a DAX resource. You can call <code>TagResource</code> up to 5 times per second, per account. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: { 'application/json': { schema: resolver(ClusterNotFoundFaultSchema) } },
      },
      '481': {
        description: 'TagQuotaPerResourceExceeded',
        content: { 'application/json': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
      },
      '482': {
        description: 'InvalidARNFault',
        content: { 'application/json': { schema: resolver(InvalidARNFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDAXV3.TagResource'),
    }),
  ),
  validator('json', TagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
