import { Elysia } from 'elysia'
import {
  BuildSchema,
  BuildArnSchema,
  BuildIdSchema,
  BuildIdOrArnSchema,
  BuildStatusSchema,
  FreeTextSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  OperatingSystemSchema,
  PositiveLongSchema,
  ServerSdkVersionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
  UpdateBuildInputSchema,
  UpdateBuildOutputSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdatebuildModel } from './model'

export const xAmzTargetGameliftUpdatebuild = new Elysia()
  .model({
    Build: BuildSchema,
    BuildArn: BuildArnSchema,
    BuildId: BuildIdSchema,
    BuildIdOrArn: BuildIdOrArnSchema,
    BuildStatus: BuildStatusSchema,
    FreeText: FreeTextSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperatingSystem: OperatingSystemSchema,
    PositiveLong: PositiveLongSchema,
    ServerSdkVersion: ServerSdkVersionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateBuildInput: UpdateBuildInputSchema,
    UpdateBuildOutput: UpdateBuildOutputSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateBuild', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdatebuildModel.UpdateBuildHeaders,
    body: 'UpdateBuildInput',
    response: {
      200: 'UpdateBuildOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates metadata in a build resource, including the build name and version. To update the metadata, specify the build ID to update and provide the new values. If successful, a build object containing the updated metadata is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html"> Upload a Custom Server Build</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'UpdateBuild',
    },
  })
