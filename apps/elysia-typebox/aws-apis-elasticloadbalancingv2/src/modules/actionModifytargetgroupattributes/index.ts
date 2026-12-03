import { Elysia, t } from 'elysia'
import {
  TargetGroupAttributeSchema,
  TargetGroupAttributeKeySchema,
  TargetGroupAttributeValueSchema,
} from '../../components/schemas'
import { ActionModifytargetgroupattributesModel } from './model'

export const actionModifytargetgroupattributes = new Elysia()
  .model({
    TargetGroupAttribute: TargetGroupAttributeSchema,
    TargetGroupAttributeKey: TargetGroupAttributeKeySchema,
    TargetGroupAttributeValue: TargetGroupAttributeValueSchema,
  })
  .get('/#Action=ModifyTargetGroupAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytargetgroupattributesModel.GET_ModifyTargetGroupAttributesQuery,
    headers: ActionModifytargetgroupattributesModel.GET_ModifyTargetGroupAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified attributes of the specified target group.',
      operationId: 'GET_ModifyTargetGroupAttributes',
    },
  })
  .post('/#Action=ModifyTargetGroupAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytargetgroupattributesModel.POST_ModifyTargetGroupAttributesQuery,
    headers: ActionModifytargetgroupattributesModel.POST_ModifyTargetGroupAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified attributes of the specified target group.',
      operationId: 'POST_ModifyTargetGroupAttributes',
    },
  })
