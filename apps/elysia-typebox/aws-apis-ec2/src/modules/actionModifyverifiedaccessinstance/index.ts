import { Elysia, t } from 'elysia'
import { ActionModifyverifiedaccessinstanceModel } from './model'

export const actionModifyverifiedaccessinstance = new Elysia()
  .get('/#Action=ModifyVerifiedAccessInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessinstanceModel.GET_ModifyVerifiedAccessInstanceQuery,
    headers: ActionModifyverifiedaccessinstanceModel.GET_ModifyVerifiedAccessInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the configuration of the specified Verified Access instance.',
      operationId: 'GET_ModifyVerifiedAccessInstance',
    },
  })
  .post('/#Action=ModifyVerifiedAccessInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessinstanceModel.POST_ModifyVerifiedAccessInstanceQuery,
    headers: ActionModifyverifiedaccessinstanceModel.POST_ModifyVerifiedAccessInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the configuration of the specified Verified Access instance.',
      operationId: 'POST_ModifyVerifiedAccessInstance',
    },
  })
