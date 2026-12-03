import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.ListServerNeighbors'),
    }),
  ),
  validator('json', ListServerNeighborsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
