import { Elysia, t } from 'elysia'
import {
  AutoDeploymentNullableSchema,
  ManagedExecutionNullableSchema,
  ParameterSchema,
  ParameterKeySchema,
  ParameterValueSchema,
  RetainStacksOnAccountRemovalNullableSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  UsePreviousValueSchema,
} from '../../components/schemas'
import { ActionCreatestacksetModel } from './model'

export const actionCreatestackset = new Elysia()
  .model({
    AutoDeploymentNullable: AutoDeploymentNullableSchema,
    ManagedExecutionNullable: ManagedExecutionNullableSchema,
    Parameter: ParameterSchema,
    ParameterKey: ParameterKeySchema,
    ParameterValue: ParameterValueSchema,
    RetainStacksOnAccountRemovalNullable: RetainStacksOnAccountRemovalNullableSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    UsePreviousValue: UsePreviousValueSchema,
  })
  .get('/#Action=CreateStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestacksetModel.GET_CreateStackSetQuery,
    headers: ActionCreatestacksetModel.GET_CreateStackSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: { tags: [], description: 'Creates a stack set.', operationId: 'GET_CreateStackSet' },
  })
  .post('/#Action=CreateStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestacksetModel.POST_CreateStackSetQuery,
    headers: ActionCreatestacksetModel.POST_CreateStackSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: { tags: [], description: 'Creates a stack set.', operationId: 'POST_CreateStackSet' },
  })
