import { Elysia, t } from 'elysia'
import { GrpcCodeSchema, HttpCodeSchema } from '../../components/schemas'
import { ActionModifytargetgroupModel } from './model'

export const actionModifytargetgroup = new Elysia()
  .model({ GrpcCode: GrpcCodeSchema, HttpCode: HttpCodeSchema })
  .get('/#Action=ModifyTargetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytargetgroupModel.GET_ModifyTargetGroupQuery,
    headers: ActionModifytargetgroupModel.GET_ModifyTargetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the health checks used when evaluating the health state of the targets in the specified target group.',
      operationId: 'GET_ModifyTargetGroup',
    },
  })
  .post('/#Action=ModifyTargetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytargetgroupModel.POST_ModifyTargetGroupQuery,
    headers: ActionModifytargetgroupModel.POST_ModifyTargetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the health checks used when evaluating the health state of the targets in the specified target group.',
      operationId: 'POST_ModifyTargetGroup',
    },
  })
