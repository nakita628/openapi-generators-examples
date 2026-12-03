import { Elysia } from 'elysia'
import {
  AliasIdOrArnSchema,
  FleetArnSchema,
  FleetIdSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  ResolveAliasInputSchema,
  ResolveAliasOutputSchema,
  TerminalRoutingStrategyExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftResolvealiasModel } from './model'

export const xAmzTargetGameliftResolvealias = new Elysia()
  .model({
    AliasIdOrArn: AliasIdOrArnSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResolveAliasInput: ResolveAliasInputSchema,
    ResolveAliasOutput: ResolveAliasOutputSchema,
    TerminalRoutingStrategyException: TerminalRoutingStrategyExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ResolveAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftResolvealiasModel.ResolveAliasHeaders,
    body: 'ResolveAliasInput',
    response: {
      200: 'ResolveAliasOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'TerminalRoutingStrategyException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the fleet ID that an alias is currently pointing to.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'ResolveAlias',
    },
  })
