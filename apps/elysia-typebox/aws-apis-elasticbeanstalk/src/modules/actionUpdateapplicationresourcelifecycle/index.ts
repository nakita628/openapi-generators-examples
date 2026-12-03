import { Elysia, t } from 'elysia'
import {
  ApplicationVersionLifecycleConfigSchema,
  BoxedBooleanSchema,
  BoxedIntSchema,
  MaxAgeRuleSchema,
  MaxCountRuleSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionUpdateapplicationresourcelifecycleModel } from './model'

export const actionUpdateapplicationresourcelifecycle = new Elysia()
  .model({
    ApplicationVersionLifecycleConfig: ApplicationVersionLifecycleConfigSchema,
    BoxedBoolean: BoxedBooleanSchema,
    BoxedInt: BoxedIntSchema,
    MaxAgeRule: MaxAgeRuleSchema,
    MaxCountRule: MaxCountRuleSchema,
    String: StringSchema,
  })
  .get('/#Action=UpdateApplicationResourceLifecycle', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateapplicationresourcelifecycleModel.GET_UpdateApplicationResourceLifecycleQuery,
    headers:
      ActionUpdateapplicationresourcelifecycleModel.GET_UpdateApplicationResourceLifecycleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies lifecycle settings for an application.',
      operationId: 'GET_UpdateApplicationResourceLifecycle',
    },
  })
  .post('/#Action=UpdateApplicationResourceLifecycle', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateapplicationresourcelifecycleModel.POST_UpdateApplicationResourceLifecycleQuery,
    headers:
      ActionUpdateapplicationresourcelifecycleModel.POST_UpdateApplicationResourceLifecycleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies lifecycle settings for an application.',
      operationId: 'POST_UpdateApplicationResourceLifecycle',
    },
  })
