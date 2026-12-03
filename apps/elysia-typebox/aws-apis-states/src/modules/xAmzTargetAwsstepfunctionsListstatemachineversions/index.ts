import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidArnSchema,
  InvalidTokenSchema,
  ListStateMachineVersionsInputSchema,
  ListStateMachineVersionsOutputSchema,
  LongArnSchema,
  PageSizeSchema,
  PageTokenSchema,
  StateMachineVersionListSchema,
  StateMachineVersionListItemSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsListstatemachineversionsModel } from './model'

export const xAmzTargetAwsstepfunctionsListstatemachineversions = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArn: InvalidArnSchema,
    InvalidToken: InvalidTokenSchema,
    ListStateMachineVersionsInput: ListStateMachineVersionsInputSchema,
    ListStateMachineVersionsOutput: ListStateMachineVersionsOutputSchema,
    LongArn: LongArnSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    StateMachineVersionList: StateMachineVersionListSchema,
    StateMachineVersionListItem: StateMachineVersionListItemSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsstepfunctionsListstatemachineversionsModel.ListStateMachineVersionsHeaders,
    body: 'ListStateMachineVersionsInput',
    response: {
      200: 'ListStateMachineVersionsOutput',
      480: 'ValidationException',
      481: 'InvalidArn',
      482: 'InvalidToken',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">versions</a> for the specified state machine Amazon Resource Name (ARN).</p> <p>The results are sorted in descending order of the version creation time.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>PublishStateMachineVersion</a> </p> </li> <li> <p> <a>DeleteStateMachineVersion</a> </p> </li> </ul>',
      operationId: 'ListStateMachineVersions',
    },
  })
