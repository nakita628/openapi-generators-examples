import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  EndpointGroupAlreadyExistsExceptionSchema,
  ListenerNotFoundExceptionSchema,
  CreateEndpointGroupResponseSchema,
  CreateEndpointGroupRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
  describeRoute({
    operationId: 'CreateEndpointGroup',
    description:
      'Create an endpoint group for the specified listener. An endpoint group is a collection of endpoints in one Amazon Web Services Region. A resource must be valid and active when you add it as an endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateEndpointGroupResponseSchema) } },
      },
      '480': {
        description: 'AcceleratorNotFoundException',
        content: { 'application/json': { schema: resolver(AcceleratorNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'EndpointGroupAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(EndpointGroupAlreadyExistsExceptionSchema) },
        },
      },
      '482': {
        description: 'ListenerNotFoundException',
        content: { 'application/json': { schema: resolver(ListenerNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '484': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '485': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateEndpointGroup'),
    }),
  ),
  validator('json', CreateEndpointGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
