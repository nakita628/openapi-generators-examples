import { Elysia } from 'elysia'
import {
  AliasSchema,
  AliasArnSchema,
  AliasIdSchema,
  AliasListSchema,
  FleetIdSchema,
  FreeTextSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAliasesInputSchema,
  ListAliasesOutputSchema,
  NonBlankAndLengthConstraintStringSchema,
  NonEmptyStringSchema,
  PositiveIntegerSchema,
  RoutingStrategySchema,
  RoutingStrategyTypeSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftListaliasesModel } from './model'

export const xAmzTargetGameliftListaliases = new Elysia()
  .model({
    Alias: AliasSchema,
    AliasArn: AliasArnSchema,
    AliasId: AliasIdSchema,
    AliasList: AliasListSchema,
    FleetId: FleetIdSchema,
    FreeText: FreeTextSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAliasesInput: ListAliasesInputSchema,
    ListAliasesOutput: ListAliasesOutputSchema,
    NonBlankAndLengthConstraintString: NonBlankAndLengthConstraintStringSchema,
    NonEmptyString: NonEmptyStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    RoutingStrategy: RoutingStrategySchema,
    RoutingStrategyType: RoutingStrategyTypeSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ListAliases', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftListaliasesModel.ListAliasesQuery,
    headers: XAmzTargetGameliftListaliasesModel.ListAliasesHeaders,
    body: 'ListAliasesInput',
    response: {
      200: 'ListAliasesOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves all aliases for this Amazon Web Services account. You can filter the result set by alias name and/or routing strategy type. Use the pagination parameters to retrieve results in sequential pages.</p> <note> <p>Returned aliases are not listed in any particular order.</p> </note> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'ListAliases',
    },
  })
