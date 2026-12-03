import { Elysia, t } from 'elysia'
import {
  ApplicationVersionLifecycleConfigSchema,
  BoxedBooleanSchema,
  BoxedIntSchema,
  MaxAgeRuleSchema,
  MaxCountRuleSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionCreateapplicationModel } from './model'

export const actionCreateapplication = new Elysia()
  .model({
    ApplicationVersionLifecycleConfig: ApplicationVersionLifecycleConfigSchema,
    BoxedBoolean: BoxedBooleanSchema,
    BoxedInt: BoxedIntSchema,
    MaxAgeRule: MaxAgeRuleSchema,
    MaxCountRule: MaxCountRuleSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/#Action=CreateApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateapplicationModel.GET_CreateApplicationQuery,
    headers: ActionCreateapplicationModel.GET_CreateApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      operationId: 'GET_CreateApplication',
    },
  })
  .post('/#Action=CreateApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateapplicationModel.POST_CreateApplicationQuery,
    headers: ActionCreateapplicationModel.POST_CreateApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      operationId: 'POST_CreateApplication',
    },
  })
