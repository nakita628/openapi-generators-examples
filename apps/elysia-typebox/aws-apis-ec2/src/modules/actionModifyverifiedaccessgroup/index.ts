import { Elysia, t } from 'elysia'
import { ActionModifyverifiedaccessgroupModel } from './model'

export const actionModifyverifiedaccessgroup = new Elysia()
  .get('/#Action=ModifyVerifiedAccessGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessgroupModel.GET_ModifyVerifiedAccessGroupQuery,
    headers: ActionModifyverifiedaccessgroupModel.GET_ModifyVerifiedAccessGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified Verified Access group configuration.',
      operationId: 'GET_ModifyVerifiedAccessGroup',
    },
  })
  .post('/#Action=ModifyVerifiedAccessGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessgroupModel.POST_ModifyVerifiedAccessGroupQuery,
    headers: ActionModifyverifiedaccessgroupModel.POST_ModifyVerifiedAccessGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified Verified Access group configuration.',
      operationId: 'POST_ModifyVerifiedAccessGroup',
    },
  })
