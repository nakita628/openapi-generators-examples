import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  UnsupportedRegionExceptionSchema,
  TaggingFailedExceptionSchema,
  DeleteMatchmakingConfigurationOutputSchema,
  DeleteMatchmakingConfigurationInputSchema,
} from '../components'

export const xAmzTargetGameLiftDeleteMatchmakingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration',
  describeRoute({
    operationId: 'DeleteMatchmakingConfiguration',
    description:
      'Permanently removes a FlexMatch matchmaking configuration. To delete, specify the configuration name. A matchmaking configuration cannot be deleted if it is being used in any active matchmaking tickets.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteMatchmakingConfigurationOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'UnsupportedRegionException',
        content: { 'application/json': { schema: resolver(UnsupportedRegionExceptionSchema) } },
      },
      '484': {
        description: 'TaggingFailedException',
        content: { 'application/json': { schema: resolver(TaggingFailedExceptionSchema) } },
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
      'x-amz-target': z.literal('GameLift.DeleteMatchmakingConfiguration'),
    }),
  ),
  validator('json', DeleteMatchmakingConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
