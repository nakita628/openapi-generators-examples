import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  UnsupportedFeatureExceptionSchema,
  AccessDeniedExceptionSchema,
  GetTaskProtectionResponseSchema,
  GetTaskProtectionRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113GetTaskProtectionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.GetTaskProtection',
  describeRoute({
    operationId: 'GetTaskProtection',
    description: 'Retrieves the protection status of tasks in an Amazon ECS service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTaskProtectionResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
        description: 'ClusterNotFoundException',
        content: { 'application/json': { schema: resolver(ClusterNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '486': {
        description: 'UnsupportedFeatureException',
        content: { 'application/json': { schema: resolver(UnsupportedFeatureExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonEC2ContainerServiceV20141113.GetTaskProtection'),
    }),
  ),
  validator('json', GetTaskProtectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
