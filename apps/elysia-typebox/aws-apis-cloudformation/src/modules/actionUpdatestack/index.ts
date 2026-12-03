import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  MonitoringTimeInMinutesSchema,
  ParameterSchema,
  ParameterKeySchema,
  ParameterValueSchema,
  RollbackTriggerSchema,
  RollbackTriggersSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TypeSchema,
  UsePreviousValueSchema,
} from '../../components/schemas'
import { ActionUpdatestackModel } from './model'

export const actionUpdatestack = new Elysia()
  .model({
    Arn: ArnSchema,
    MonitoringTimeInMinutes: MonitoringTimeInMinutesSchema,
    Parameter: ParameterSchema,
    ParameterKey: ParameterKeySchema,
    ParameterValue: ParameterValueSchema,
    RollbackTrigger: RollbackTriggerSchema,
    RollbackTriggers: RollbackTriggersSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Type: TypeSchema,
    UsePreviousValue: UsePreviousValueSchema,
  })
  .get('/#Action=UpdateStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatestackModel.GET_UpdateStackQuery,
    headers: ActionUpdatestackModel.GET_UpdateStackHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html">Updating a Stack</a>.</p>',
      operationId: 'GET_UpdateStack',
    },
  })
  .post('/#Action=UpdateStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatestackModel.POST_UpdateStackQuery,
    headers: ActionUpdatestackModel.POST_UpdateStackHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html">Updating a Stack</a>.</p>',
      operationId: 'POST_UpdateStack',
    },
  })
