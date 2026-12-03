import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceInUseExceptionSchema,
  UndeploySystemInstanceResponseSchema,
  UndeploySystemInstanceRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
  describeRoute({
    deprecated: true,
    operationId: 'UndeploySystemInstance',
    description: 'Removes a system instance from its target (Cloud or Greengrass).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UndeploySystemInstanceResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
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
      'x-amz-target': "'IotThingsGraphFrontEndService.UndeploySystemInstance'",
    }),
  ),
  validator('json', UndeploySystemInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
