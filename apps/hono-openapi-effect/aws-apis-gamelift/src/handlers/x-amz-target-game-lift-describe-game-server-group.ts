import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  UnauthorizedExceptionSchema,
  DescribeGameServerGroupOutputSchema,
  DescribeGameServerGroupInputSchema,
} from '../components'

export const xAmzTargetGameLiftDescribeGameServerGroupHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameServerGroup',
  describeRoute({
    operationId: 'DescribeGameServerGroup',
    description:
      '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves information on a game server group. This operation returns only properties related to Amazon GameLift FleetIQ. To view or update properties for the corresponding Auto Scaling group, such as launch template, auto scaling policies, and maximum/minimum group size, access the Auto Scaling group directly.</p> <p>To get attributes for a game server group, provide a group name or ARN value. If successful, a <code>GameServerGroup</code> object is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeGameServerGroupOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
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
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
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
        'x-amz-target': Schema.Literal('GameLift.DescribeGameServerGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeGameServerGroupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
