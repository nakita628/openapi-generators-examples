import { Elysia } from 'elysia'
import {
  AliasSchema,
  AliasArnSchema,
  AliasIdSchema,
  AliasIdOrArnSchema,
  DescribeAliasInputSchema,
  DescribeAliasOutputSchema,
  FleetIdSchema,
  FreeTextSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonBlankAndLengthConstraintStringSchema,
  NotFoundExceptionSchema,
  RoutingStrategySchema,
  RoutingStrategyTypeSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribealiasModel } from './model'

export const xAmzTargetGameliftDescribealias = new Elysia()
  .model({
    Alias: AliasSchema,
    AliasArn: AliasArnSchema,
    AliasId: AliasIdSchema,
    AliasIdOrArn: AliasIdOrArnSchema,
    DescribeAliasInput: DescribeAliasInputSchema,
    DescribeAliasOutput: DescribeAliasOutputSchema,
    FleetId: FleetIdSchema,
    FreeText: FreeTextSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonBlankAndLengthConstraintString: NonBlankAndLengthConstraintStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    RoutingStrategy: RoutingStrategySchema,
    RoutingStrategyType: RoutingStrategyTypeSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDescribealiasModel.DescribeAliasHeaders,
    body: 'DescribeAliasInput',
    response: {
      200: 'DescribeAliasOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves properties for an alias. This operation returns all alias metadata and settings. To get an alias\'s target fleet ID only, use <code>ResolveAlias</code>. </p> <p>To get alias properties, specify the alias ID. If successful, the requested alias record is returned.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DescribeAlias',
    },
  })
