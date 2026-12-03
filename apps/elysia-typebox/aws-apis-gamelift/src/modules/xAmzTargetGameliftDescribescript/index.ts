import { Elysia } from 'elysia'
import {
  DescribeScriptInputSchema,
  DescribeScriptOutputSchema,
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
} from '../../components/schemas'
import { XAmzTargetGameliftDescribescriptModel } from './model'

export const xAmzTargetGameliftDescribescript = new Elysia()
  .model({
    DescribeScriptInput: DescribeScriptInputSchema,
    DescribeScriptOutput: DescribeScriptOutputSchema,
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
  })
  .post('/#X-Amz-Target=GameLift.DescribeScript', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDescribescriptModel.DescribeScriptHeaders,
    body: 'DescribeScriptInput',
    response: {
      200: 'DescribeScriptOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'InternalServiceException',
      483: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves properties for a Realtime script. </p> <p>To request a script record, specify the script ID. If successful, an object containing the script properties is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DescribeScript',
    },
  })
