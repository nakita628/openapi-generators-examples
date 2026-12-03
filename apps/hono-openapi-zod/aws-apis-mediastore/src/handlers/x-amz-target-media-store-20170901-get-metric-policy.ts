import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PolicyNotFoundExceptionSchema,
  GetMetricPolicyOutputSchema,
  GetMetricPolicyInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901GetMetricPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
  describeRoute({
    operationId: 'GetMetricPolicy',
    description: 'Returns the metric policy for the specified container. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetMetricPolicyOutputSchema) } },
      },
      '480': {
        description: 'ContainerNotFoundException',
        content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'PolicyNotFoundException',
        content: { 'application/json': { schema: resolver(PolicyNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ContainerInUseException',
        content: { 'application/json': { schema: resolver(ContainerInUseExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': z.literal('MediaStore_20170901.GetMetricPolicy'),
    }),
  ),
  validator('json', GetMetricPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
