import { Elysia, t } from 'elysia'
import {
  BuildIdOrArnSchema,
  DeleteBuildInputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  TaggingFailedExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletebuildModel } from './model'

export const xAmzTargetGameliftDeletebuild = new Elysia()
  .model({
    BuildIdOrArn: BuildIdOrArnSchema,
    DeleteBuildInput: DeleteBuildInputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteBuild', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletebuildModel.DeleteBuildHeaders,
    body: 'DeleteBuildInput',
    response: {
      200: t.Void(),
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'InternalServiceException',
      483: 'TaggingFailedException',
      484: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a build. This operation permanently deletes the build resource and any uploaded build files. Deleting a build does not affect the status of any active fleets using the build, but you can no longer create new fleets with the deleted build.</p> <p>To delete a build, specify the build ID. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html"> Upload a Custom Server Build</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DeleteBuild',
    },
  })
