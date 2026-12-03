import { Elysia } from 'elysia'
import {
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListScriptsInputSchema,
  ListScriptsOutputSchema,
  NonEmptyStringSchema,
  NonZeroAndMaxStringSchema,
  PositiveIntegerSchema,
  PositiveLongSchema,
  S3LocationSchema,
  ScriptSchema,
  ScriptArnSchema,
  ScriptIdSchema,
  ScriptListSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftListscriptsModel } from './model'

export const xAmzTargetGameliftListscripts = new Elysia()
  .model({
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListScriptsInput: ListScriptsInputSchema,
    ListScriptsOutput: ListScriptsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    PositiveLong: PositiveLongSchema,
    S3Location: S3LocationSchema,
    Script: ScriptSchema,
    ScriptArn: ScriptArnSchema,
    ScriptId: ScriptIdSchema,
    ScriptList: ScriptListSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ListScripts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftListscriptsModel.ListScriptsQuery,
    headers: XAmzTargetGameliftListscriptsModel.ListScriptsHeaders,
    body: 'ListScriptsInput',
    response: {
      200: 'ListScriptsOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves script records for all Realtime scripts that are associated with the Amazon Web Services account in use. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'ListScripts',
    },
  })
