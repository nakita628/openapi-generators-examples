import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  UnauthorizedExceptionSchema,
  StopGameSessionPlacementOutputSchema,
  StopGameSessionPlacementInputSchema,
} from '../components'

export const xAmzTargetGameLiftStopGameSessionPlacementHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StopGameSessionPlacement',
  describeRoute({
    operationId: 'StopGameSessionPlacement',
    description:
      'Cancels a game session placement that is in <code>PENDING</code> status. To stop a placement, provide the placement ID values. If successful, the placement is moved to <code>CANCELLED</code> status.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopGameSessionPlacementOutputSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '483': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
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
      'x-amz-target': "'GameLift.StopGameSessionPlacement'",
    }),
  ),
  validator('json', StopGameSessionPlacementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
