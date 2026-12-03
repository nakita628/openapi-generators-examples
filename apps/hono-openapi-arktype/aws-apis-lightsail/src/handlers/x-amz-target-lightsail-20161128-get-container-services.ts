import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  UnauthenticatedExceptionSchema,
  ContainerServicesListResultSchema,
  GetContainerServicesRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128GetContainerServicesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContainerServices',
  describeRoute({
    operationId: 'GetContainerServices',
    description:
      'Returns information about one or more of your Amazon Lightsail container services.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ContainerServicesListResultSchema) } },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'UnauthenticatedException',
        content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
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
      'x-amz-target': "'Lightsail_20161128.GetContainerServices'",
    }),
  ),
  validator('json', GetContainerServicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
