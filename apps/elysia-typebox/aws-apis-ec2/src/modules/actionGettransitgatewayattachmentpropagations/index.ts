import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGettransitgatewayattachmentpropagationsModel } from './model'

export const actionGettransitgatewayattachmentpropagations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetTransitGatewayAttachmentPropagations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayattachmentpropagationsModel.GET_GetTransitGatewayAttachmentPropagationsQuery,
    headers:
      ActionGettransitgatewayattachmentpropagationsModel.GET_GetTransitGatewayAttachmentPropagationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the route tables to which the specified resource attachment propagates routes.',
      operationId: 'GET_GetTransitGatewayAttachmentPropagations',
    },
  })
  .post('/#Action=GetTransitGatewayAttachmentPropagations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayattachmentpropagationsModel.POST_GetTransitGatewayAttachmentPropagationsQuery,
    headers:
      ActionGettransitgatewayattachmentpropagationsModel.POST_GetTransitGatewayAttachmentPropagationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the route tables to which the specified resource attachment propagates routes.',
      operationId: 'POST_GetTransitGatewayAttachmentPropagations',
    },
  })
