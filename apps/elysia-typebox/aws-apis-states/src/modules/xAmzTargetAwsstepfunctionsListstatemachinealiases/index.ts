import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidArnSchema,
  InvalidTokenSchema,
  ListStateMachineAliasesInputSchema,
  ListStateMachineAliasesOutputSchema,
  LongArnSchema,
  PageSizeSchema,
  PageTokenSchema,
  ResourceNotFoundSchema,
  StateMachineAliasListSchema,
  StateMachineAliasListItemSchema,
  StateMachineDeletingSchema,
  StateMachineDoesNotExistSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsListstatemachinealiasesModel } from './model'

export const xAmzTargetAwsstepfunctionsListstatemachinealiases = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArn: InvalidArnSchema,
    InvalidToken: InvalidTokenSchema,
    ListStateMachineAliasesInput: ListStateMachineAliasesInputSchema,
    ListStateMachineAliasesOutput: ListStateMachineAliasesOutputSchema,
    LongArn: LongArnSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StateMachineAliasList: StateMachineAliasListSchema,
    StateMachineAliasListItem: StateMachineAliasListItemSchema,
    StateMachineDeleting: StateMachineDeletingSchema,
    StateMachineDoesNotExist: StateMachineDoesNotExistSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsListstatemachinealiasesModel.ListStateMachineAliasesHeaders,
    body: 'ListStateMachineAliasesInput',
    response: {
      200: 'ListStateMachineAliasesOutput',
      480: 'InvalidArn',
      481: 'InvalidToken',
      482: 'ResourceNotFound',
      483: 'StateMachineDoesNotExist',
      484: 'StateMachineDeleting',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">aliases</a> for a specified state machine ARN. Results are sorted by time, with the most recently created aliases listed first. </p> <p>To list aliases that reference a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, you can specify the version ARN in the <code>stateMachineArn</code> parameter.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
      operationId: 'ListStateMachineAliases',
    },
  })
