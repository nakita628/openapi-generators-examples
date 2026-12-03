import { Elysia, t } from 'elysia'
import { ActionDeleteverifiedaccessgroupModel } from './model'

export const actionDeleteverifiedaccessgroup = new Elysia()
  .get('/#Action=DeleteVerifiedAccessGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccessgroupModel.GET_DeleteVerifiedAccessGroupQuery,
    headers: ActionDeleteverifiedaccessgroupModel.GET_DeleteVerifiedAccessGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access group.',
      operationId: 'GET_DeleteVerifiedAccessGroup',
    },
  })
  .post('/#Action=DeleteVerifiedAccessGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccessgroupModel.POST_DeleteVerifiedAccessGroupQuery,
    headers: ActionDeleteverifiedaccessgroupModel.POST_DeleteVerifiedAccessGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access group.',
      operationId: 'POST_DeleteVerifiedAccessGroup',
    },
  })
