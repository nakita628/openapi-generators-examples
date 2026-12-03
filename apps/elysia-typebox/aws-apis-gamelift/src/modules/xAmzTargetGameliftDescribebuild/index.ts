import { Elysia } from 'elysia'
import {
  BuildSchema,
  BuildArnSchema,
  BuildIdSchema,
  BuildIdOrArnSchema,
  BuildStatusSchema,
  DescribeBuildInputSchema,
  DescribeBuildOutputSchema,
  FreeTextSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  OperatingSystemSchema,
  PositiveLongSchema,
  ServerSdkVersionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribebuildModel } from './model'

export const xAmzTargetGameliftDescribebuild = new Elysia()
  .model({
    Build: BuildSchema,
    BuildArn: BuildArnSchema,
    BuildId: BuildIdSchema,
    BuildIdOrArn: BuildIdOrArnSchema,
    BuildStatus: BuildStatusSchema,
    DescribeBuildInput: DescribeBuildInputSchema,
    DescribeBuildOutput: DescribeBuildOutputSchema,
    FreeText: FreeTextSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperatingSystem: OperatingSystemSchema,
    PositiveLong: PositiveLongSchema,
    ServerSdkVersion: ServerSdkVersionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeBuild', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDescribebuildModel.DescribeBuildHeaders,
    body: 'DescribeBuildInput',
    response: {
      200: 'DescribeBuildOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves properties for a custom game build. To request a build resource, specify a build ID. If successful, an object containing the build properties is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html"> Upload a Custom Server Build</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DescribeBuild',
    },
  })
