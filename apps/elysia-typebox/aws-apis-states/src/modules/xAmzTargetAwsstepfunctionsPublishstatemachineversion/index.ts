import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConflictExceptionSchema,
  InvalidArnSchema,
  PublishStateMachineVersionInputSchema,
  PublishStateMachineVersionOutputSchema,
  RevisionIdSchema,
  ServiceQuotaExceededExceptionSchema,
  StateMachineDeletingSchema,
  StateMachineDoesNotExistSchema,
  TimestampSchema,
  ValidationExceptionSchema,
  VersionDescriptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsPublishstatemachineversionModel } from './model'

export const xAmzTargetAwsstepfunctionsPublishstatemachineversion = new Elysia()
  .model({
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    InvalidArn: InvalidArnSchema,
    PublishStateMachineVersionInput: PublishStateMachineVersionInputSchema,
    PublishStateMachineVersionOutput: PublishStateMachineVersionOutputSchema,
    RevisionId: RevisionIdSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StateMachineDeleting: StateMachineDeletingSchema,
    StateMachineDoesNotExist: StateMachineDoesNotExistSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
    VersionDescription: VersionDescriptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsstepfunctionsPublishstatemachineversionModel.PublishStateMachineVersionHeaders,
    body: 'PublishStateMachineVersionInput',
    response: {
      200: 'PublishStateMachineVersionOutput',
      480: 'ValidationException',
      481: 'StateMachineDeleting',
      482: 'StateMachineDoesNotExist',
      483: 'ServiceQuotaExceededException',
      484: 'ConflictException',
      485: 'InvalidArn',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a <a href=\"https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html\">version</a> from the current revision of a state machine. Use versions to create immutable snapshots of your state machine. You can start executions from versions either directly or with an alias. To create an alias, use <a>CreateStateMachineAlias</a>.</p> <p>You can publish up to 1000 versions for each state machine. You must manually delete unused versions using the <a>DeleteStateMachineVersion</a> API action.</p> <p> <code>PublishStateMachineVersion</code> is an idempotent API. It doesn't create a duplicate state machine version if it already exists for the current revision. Step Functions bases <code>PublishStateMachineVersion</code>'s idempotency check on the <code>stateMachineArn</code>, <code>name</code>, and <code>revisionId</code> parameters. Requests with the same parameters return a successful idempotent response. If you don't specify a <code>revisionId</code>, Step Functions checks for a previously published version of the state machine's current revision.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>DeleteStateMachineVersion</a> </p> </li> <li> <p> <a>ListStateMachineVersions</a> </p> </li> </ul>",
      operationId: 'PublishStateMachineVersion',
    },
  })
