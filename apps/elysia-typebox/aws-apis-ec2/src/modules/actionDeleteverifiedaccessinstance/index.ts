import { Elysia, t } from 'elysia'
import { ActionDeleteverifiedaccessinstanceModel } from './model'

export const actionDeleteverifiedaccessinstance = new Elysia()
  .get('/#Action=DeleteVerifiedAccessInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccessinstanceModel.GET_DeleteVerifiedAccessInstanceQuery,
    headers: ActionDeleteverifiedaccessinstanceModel.GET_DeleteVerifiedAccessInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access instance.',
      operationId: 'GET_DeleteVerifiedAccessInstance',
    },
  })
  .post('/#Action=DeleteVerifiedAccessInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccessinstanceModel.POST_DeleteVerifiedAccessInstanceQuery,
    headers: ActionDeleteverifiedaccessinstanceModel.POST_DeleteVerifiedAccessInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access instance.',
      operationId: 'POST_DeleteVerifiedAccessInstance',
    },
  })
