import { Elysia, t } from 'elysia'
import { IntegerOptionalSchema, StringSchema, StringListSchema } from '../../components/schemas'
import { ActionModifydbproxytargetgroupModel } from './model'

export const actionModifydbproxytargetgroup = new Elysia()
  .model({
    IntegerOptional: IntegerOptionalSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .get('/#Action=ModifyDBProxyTargetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbproxytargetgroupModel.GET_ModifyDBProxyTargetGroupQuery,
    headers: ActionModifydbproxytargetgroupModel.GET_ModifyDBProxyTargetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the properties of a <code>DBProxyTargetGroup</code>.',
      operationId: 'GET_ModifyDBProxyTargetGroup',
    },
  })
  .post('/#Action=ModifyDBProxyTargetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbproxytargetgroupModel.POST_ModifyDBProxyTargetGroupQuery,
    headers: ActionModifydbproxytargetgroupModel.POST_ModifyDBProxyTargetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the properties of a <code>DBProxyTargetGroup</code>.',
      operationId: 'POST_ModifyDBProxyTargetGroup',
    },
  })
