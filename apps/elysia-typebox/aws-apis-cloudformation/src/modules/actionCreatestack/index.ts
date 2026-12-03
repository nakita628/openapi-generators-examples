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
import { ActionCreatestackModel } from './model'

export const actionCreatestack = new Elysia()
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
  .get('/#Action=CreateStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestackModel.GET_CreateStackQuery,
    headers: ActionCreatestackModel.GET_CreateStackHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the <a>DescribeStacks</a> operation.',
      operationId: 'GET_CreateStack',
    },
  })
  .post('/#Action=CreateStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestackModel.POST_CreateStackQuery,
    headers: ActionCreatestackModel.POST_CreateStackHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the <a>DescribeStacks</a> operation.',
      operationId: 'POST_CreateStack',
    },
  })
