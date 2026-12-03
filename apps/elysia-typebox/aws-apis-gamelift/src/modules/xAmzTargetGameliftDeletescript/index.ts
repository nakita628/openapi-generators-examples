import { Elysia, t } from 'elysia'
import {
  DeleteScriptInputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  ScriptIdOrArnSchema,
  TaggingFailedExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletescriptModel } from './model'

export const xAmzTargetGameliftDeletescript = new Elysia()
  .model({
    DeleteScriptInput: DeleteScriptInputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ScriptIdOrArn: ScriptIdOrArnSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteScript', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletescriptModel.DeleteScriptHeaders,
    body: 'DeleteScriptInput',
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'UnauthorizedException',
      482: 'NotFoundException',
      483: 'TaggingFailedException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a Realtime script. This operation permanently deletes the script record. If script files were uploaded, they are also deleted (files stored in an S3 bucket are not deleted). </p> <p>To delete a script, specify the script ID. Before deleting a script, be sure to terminate all fleets that are deployed with the script being deleted. Fleet instances periodically check for script updates, and if the script record no longer exists, the instance will go into an error state and be unable to host game sessions.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DeleteScript',
    },
  })
