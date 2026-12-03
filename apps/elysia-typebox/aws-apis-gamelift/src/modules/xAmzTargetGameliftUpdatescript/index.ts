import { Elysia } from 'elysia'
import {
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  PositiveLongSchema,
  S3LocationSchema,
  ScriptSchema,
  ScriptArnSchema,
  ScriptIdSchema,
  ScriptIdOrArnSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
  UpdateScriptInputSchema,
  UpdateScriptOutputSchema,
  ZipBlobSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdatescriptModel } from './model'

export const xAmzTargetGameliftUpdatescript = new Elysia()
  .model({
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PositiveLong: PositiveLongSchema,
    S3Location: S3LocationSchema,
    Script: ScriptSchema,
    ScriptArn: ScriptArnSchema,
    ScriptId: ScriptIdSchema,
    ScriptIdOrArn: ScriptIdOrArnSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateScriptInput: UpdateScriptInputSchema,
    UpdateScriptOutput: UpdateScriptOutputSchema,
    ZipBlob: ZipBlobSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateScript', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdatescriptModel.UpdateScriptHeaders,
    body: 'UpdateScriptInput',
    response: {
      200: 'UpdateScriptOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates Realtime script metadata and content.</p> <p>To update script metadata, specify the script ID and provide updated name and/or version values. </p> <p>To update script content, provide an updated zip file by pointing to either a local file or an Amazon S3 bucket location. You can use either method regardless of how the original script was uploaded. Use the <i>Version</i> parameter to track updates to the script.</p> <p>If the call is successful, the updated metadata is stored in the script record and a revised script is uploaded to the Amazon GameLift service. Once the script is updated and acquired by a fleet instance, the new version is used for all new game sessions. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'UpdateScript',
    },
  })
