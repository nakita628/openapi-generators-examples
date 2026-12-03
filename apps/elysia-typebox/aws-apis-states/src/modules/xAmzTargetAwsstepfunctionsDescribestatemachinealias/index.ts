import { Elysia } from 'elysia'
import {
  AliasDescriptionSchema,
  ArnSchema,
  DescribeStateMachineAliasInputSchema,
  DescribeStateMachineAliasOutputSchema,
  InvalidArnSchema,
  NameSchema,
  ResourceNotFoundSchema,
  RoutingConfigurationListSchema,
  RoutingConfigurationListItemSchema,
  TimestampSchema,
  ValidationExceptionSchema,
  VersionWeightSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDescribestatemachinealiasModel } from './model'

export const xAmzTargetAwsstepfunctionsDescribestatemachinealias = new Elysia()
  .model({
    AliasDescription: AliasDescriptionSchema,
    Arn: ArnSchema,
    DescribeStateMachineAliasInput: DescribeStateMachineAliasInputSchema,
    DescribeStateMachineAliasOutput: DescribeStateMachineAliasOutputSchema,
    InvalidArn: InvalidArnSchema,
    Name: NameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoutingConfigurationList: RoutingConfigurationListSchema,
    RoutingConfigurationListItem: RoutingConfigurationListItemSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
    VersionWeight: VersionWeightSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsstepfunctionsDescribestatemachinealiasModel.DescribeStateMachineAliasHeaders,
    body: 'DescribeStateMachineAliasInput',
    response: {
      200: 'DescribeStateMachineAliasOutput',
      480: 'ValidationException',
      481: 'InvalidArn',
      482: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns details about a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
      operationId: 'DescribeStateMachineAlias',
    },
  })
