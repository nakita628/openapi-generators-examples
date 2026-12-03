import { Elysia } from 'elysia'
import {
  AliasSchema,
  AliasArnSchema,
  AliasIdSchema,
  AliasIdOrArnSchema,
  FleetIdSchema,
  FreeTextSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonBlankAndLengthConstraintStringSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  RoutingStrategySchema,
  RoutingStrategyTypeSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
  UpdateAliasInputSchema,
  UpdateAliasOutputSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdatealiasModel } from './model'

export const xAmzTargetGameliftUpdatealias = new Elysia()
  .model({
    Alias: AliasSchema,
    AliasArn: AliasArnSchema,
    AliasId: AliasIdSchema,
    AliasIdOrArn: AliasIdOrArnSchema,
    FleetId: FleetIdSchema,
    FreeText: FreeTextSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonBlankAndLengthConstraintString: NonBlankAndLengthConstraintStringSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    RoutingStrategy: RoutingStrategySchema,
    RoutingStrategyType: RoutingStrategyTypeSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateAliasInput: UpdateAliasInputSchema,
    UpdateAliasOutput: UpdateAliasOutputSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdatealiasModel.UpdateAliasHeaders,
    body: 'UpdateAliasInput',
    response: {
      200: 'UpdateAliasOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates properties for an alias. To update properties, specify the alias ID to be updated and provide the information to be changed. To reassign an alias to another fleet, provide an updated routing strategy. If successful, the updated alias record is returned.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'UpdateAlias',
    },
  })
