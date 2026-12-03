import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConflictExceptionSchema,
  DeleteStateMachineAliasInputSchema,
  DeleteStateMachineAliasOutputSchema,
  InvalidArnSchema,
  ResourceNotFoundSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDeletestatemachinealiasModel } from './model'

export const xAmzTargetAwsstepfunctionsDeletestatemachinealias = new Elysia()
  .model({
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteStateMachineAliasInput: DeleteStateMachineAliasInputSchema,
    DeleteStateMachineAliasOutput: DeleteStateMachineAliasOutputSchema,
    InvalidArn: InvalidArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsDeletestatemachinealiasModel.DeleteStateMachineAliasHeaders,
    body: 'DeleteStateMachineAliasInput',
    response: {
      200: 'DeleteStateMachineAliasOutput',
      480: 'ValidationException',
      481: 'InvalidArn',
      482: 'ResourceNotFound',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <p>After you delete a state machine alias, you can\'t use it to start executions. When you delete a state machine alias, Step Functions doesn\'t delete the state machine versions that alias references.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> </ul>',
      operationId: 'DeleteStateMachineAlias',
    },
  })
