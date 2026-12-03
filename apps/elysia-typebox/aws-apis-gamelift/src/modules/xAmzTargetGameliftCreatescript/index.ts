import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  CreateScriptInputSchema,
  CreateScriptOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  NonZeroAndMaxStringSchema,
  PositiveLongSchema,
  S3LocationSchema,
  ScriptSchema,
  ScriptArnSchema,
  ScriptIdSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TaggingFailedExceptionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
  ZipBlobSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftCreatescriptModel } from './model'

export const xAmzTargetGameliftCreatescript = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    CreateScriptInput: CreateScriptInputSchema,
    CreateScriptOutput: CreateScriptOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    PositiveLong: PositiveLongSchema,
    S3Location: S3LocationSchema,
    Script: ScriptSchema,
    ScriptArn: ScriptArnSchema,
    ScriptId: ScriptIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    ZipBlob: ZipBlobSchema,
  })
  .post('/#X-Amz-Target=GameLift.CreateScript', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftCreatescriptModel.CreateScriptHeaders,
    body: 'CreateScriptInput',
    response: {
      200: 'CreateScriptOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'ConflictException',
      483: 'TaggingFailedException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new script record for your Realtime Servers script. Realtime scripts are JavaScript that provide configuration settings and optional custom game logic for your game. The script is deployed when you create a Realtime Servers fleet to host your game sessions. Script logic is executed during an active game session. </p> <p>To create a new script record, specify a script name and provide the script file(s). The script files and all dependencies must be zipped into a single file. You can pull the zip file from either of these locations: </p> <ul> <li> <p>A locally available directory. Use the <i>ZipFile</i> parameter for this option.</p> </li> <li> <p>An Amazon Simple Storage Service (Amazon S3) bucket under your Amazon Web Services account. Use the <i>StorageLocation</i> parameter for this option. You\'ll need to have an Identity Access Management (IAM) role that allows the Amazon GameLift service to access your S3 bucket. </p> </li> </ul> <p>If the call is successful, a new script record is created with a unique script ID. If the script file is provided as a local file, the file is uploaded to an Amazon GameLift-owned S3 bucket and the script record\'s storage location reflects this location. If the script file is provided as an S3 bucket, Amazon GameLift accesses the file at this storage location as needed for deployment.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html">Amazon GameLift Realtime Servers</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/setting-up-role.html">Set Up a Role for Amazon GameLift Access</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'CreateScript',
    },
  })
