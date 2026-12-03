import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuthorizationErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  ListServerNeighborsResponseSchema,
  ListServerNeighborsRequestSchema,
} from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101ListServerNeighborsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
  describeRoute({
    operationId: 'ListServerNeighbors',
    description:
      'Retrieves a list of servers that are one network hop away from a specified server.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListServerNeighborsResponseSchema) } },
      },
      '480': {
        description: 'AuthorizationErrorException',
        content: { 'application/json': { schema: resolver(AuthorizationErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '483': {
        description: 'ServerInternalErrorException',
        content: { 'application/json': { schema: resolver(ServerInternalErrorExceptionSchema) } },
      },
      '484': {
        description: 'HomeRegionNotSetException',
        content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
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
      'x-amz-target': "'AWSPoseidonService_V2015_11_01.ListServerNeighbors'",
    }),
  ),
  validator('json', ListServerNeighborsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
