import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  NamespaceNotFoundExceptionSchema,
  ClusterNotFoundExceptionSchema,
  UnsupportedFeatureExceptionSchema,
  PlatformUnknownExceptionSchema,
  PlatformTaskDefinitionIncompatibilityExceptionSchema,
  AccessDeniedExceptionSchema,
  CreateTaskSetResponseSchema,
  CreateTaskSetRequestSchema,
  ServiceNotFoundExceptionSchema,
  ServiceNotActiveExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113CreateTaskSetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateTaskSet',
  describeRoute({
    operationId: 'CreateTaskSet',
    description:
      'Create a task set in the specified cluster and service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateTaskSetResponseSchema) } },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'ClusterNotFoundException',
        content: { 'application/json': { schema: resolver(ClusterNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedFeatureException',
        content: { 'application/json': { schema: resolver(UnsupportedFeatureExceptionSchema) } },
      },
      '485': {
        description: 'PlatformUnknownException',
        content: { 'application/json': { schema: resolver(PlatformUnknownExceptionSchema) } },
      },
      '486': {
        description: 'PlatformTaskDefinitionIncompatibilityException',
        content: {
          'application/json': {
            schema: resolver(PlatformTaskDefinitionIncompatibilityExceptionSchema),
          },
        },
      },
      '487': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '488': {
        description: 'ServiceNotFoundException',
        content: { 'application/json': { schema: resolver(ServiceNotFoundExceptionSchema) } },
      },
      '489': {
        description: 'ServiceNotActiveException',
        content: { 'application/json': { schema: resolver(ServiceNotActiveExceptionSchema) } },
      },
      '490': {
        description: 'NamespaceNotFoundException',
        content: { 'application/json': { schema: resolver(NamespaceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonEC2ContainerServiceV20141113.CreateTaskSet'),
    }),
  ),
  validator('json', CreateTaskSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
