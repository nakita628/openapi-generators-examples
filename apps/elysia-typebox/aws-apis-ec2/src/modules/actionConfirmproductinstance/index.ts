import { Elysia, t } from 'elysia'
import { ActionConfirmproductinstanceModel } from './model'

export const actionConfirmproductinstance = new Elysia()
  .get('/#Action=ConfirmProductInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionConfirmproductinstanceModel.GET_ConfirmProductInstanceQuery,
    headers: ActionConfirmproductinstanceModel.GET_ConfirmProductInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
      operationId: 'GET_ConfirmProductInstance',
    },
  })
  .post('/#Action=ConfirmProductInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionConfirmproductinstanceModel.POST_ConfirmProductInstanceQuery,
    headers: ActionConfirmproductinstanceModel.POST_ConfirmProductInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
      operationId: 'POST_ConfirmProductInstance',
    },
  })
