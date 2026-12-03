import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuthorizationErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  StartDataCollectionByAgentIdsResponseSchema,
  StartDataCollectionByAgentIdsRequestSchema,
} from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101StartDataCollectionByAgentIdsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    describeRoute({
      operationId: 'StartDataCollectionByAgentIds',
      description: 'Instructs the specified agents or connectors to start collecting data.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartDataCollectionByAgentIdsResponseSchema) },
          },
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
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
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
        'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds'),
      }),
    ),
    validator('json', StartDataCollectionByAgentIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
