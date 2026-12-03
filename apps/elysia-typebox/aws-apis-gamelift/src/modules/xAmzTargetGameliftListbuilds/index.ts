import { Elysia } from 'elysia'
import {
  BuildSchema,
  BuildArnSchema,
  BuildIdSchema,
  BuildListSchema,
  BuildStatusSchema,
  FreeTextSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListBuildsInputSchema,
  ListBuildsOutputSchema,
  NonEmptyStringSchema,
  OperatingSystemSchema,
  PositiveIntegerSchema,
  PositiveLongSchema,
  ServerSdkVersionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftListbuildsModel } from './model'

export const xAmzTargetGameliftListbuilds = new Elysia()
  .model({
    Build: BuildSchema,
    BuildArn: BuildArnSchema,
    BuildId: BuildIdSchema,
    BuildList: BuildListSchema,
    BuildStatus: BuildStatusSchema,
    FreeText: FreeTextSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListBuildsInput: ListBuildsInputSchema,
    ListBuildsOutput: ListBuildsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    OperatingSystem: OperatingSystemSchema,
    PositiveInteger: PositiveIntegerSchema,
    PositiveLong: PositiveLongSchema,
    ServerSdkVersion: ServerSdkVersionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ListBuilds', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftListbuildsModel.ListBuildsQuery,
    headers: XAmzTargetGameliftListbuildsModel.ListBuildsHeaders,
    body: 'ListBuildsInput',
    response: {
      200: 'ListBuildsOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves build resources for all builds associated with the Amazon Web Services account in use. You can limit results to builds that are in a specific status by using the <code>Status</code> parameter. Use the pagination parameters to retrieve results in a set of sequential pages. </p> <note> <p>Build resources are not listed in any particular order.</p> </note> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html"> Upload a Custom Server Build</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'ListBuilds',
    },
  })
