import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  UnsupportedRegionExceptionSchema,
  UnauthorizedExceptionSchema,
  StopFleetActionsOutputSchema,
  StopFleetActionsInputSchema,
} from '../components'

export const xAmzTargetGameLiftStopFleetActionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StopFleetActions',
  describeRoute({
    operationId: 'StopFleetActions',
    description:
      '<p>Suspends certain types of activity in a fleet location. Currently, this operation is used to stop auto-scaling activity. For multi-location fleets, fleet actions are managed separately for each location. </p> <p>Stopping fleet actions has several potential purposes. It allows you to temporarily stop auto-scaling activity but retain your scaling policies for use in the future. For multi-location fleets, you can set up fleet-wide auto-scaling, and then opt out of it for certain locations. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To stop actions on instances in the fleet\'s home Region, provide a fleet ID and the type of actions to suspend. </p> </li> <li> <p>To stop actions on instances in one of the fleet\'s remote locations, provide a fleet ID, a location name, and the type of actions to suspend. </p> </li> </ul> <p>If successful, Amazon GameLift no longer initiates scaling events except in response to manual changes using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html">UpdateFleetCapacity</a>.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift Fleets</a> </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopFleetActionsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'UnauthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthorizedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedRegionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedRegionExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('GameLift.StopFleetActions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopFleetActionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
