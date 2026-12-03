import { Elysia, t } from 'elysia'
import { ActionGetservicelinkedroledeletionstatusModel } from './model'

export const actionGetservicelinkedroledeletionstatus = new Elysia()
  .get('/#Action=GetServiceLinkedRoleDeletionStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetservicelinkedroledeletionstatusModel.GET_GetServiceLinkedRoleDeletionStatusQuery,
    headers:
      ActionGetservicelinkedroledeletionstatusModel.GET_GetServiceLinkedRoleDeletionStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the status of your service-linked role deletion. After you use <a>DeleteServiceLinkedRole</a> to submit a service-linked role for deletion, you can use the <code>DeletionTaskId</code> parameter in <code>GetServiceLinkedRoleDeletionStatus</code> to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service.',
      operationId: 'GET_GetServiceLinkedRoleDeletionStatus',
    },
  })
  .post('/#Action=GetServiceLinkedRoleDeletionStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetservicelinkedroledeletionstatusModel.POST_GetServiceLinkedRoleDeletionStatusQuery,
    headers:
      ActionGetservicelinkedroledeletionstatusModel.POST_GetServiceLinkedRoleDeletionStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the status of your service-linked role deletion. After you use <a>DeleteServiceLinkedRole</a> to submit a service-linked role for deletion, you can use the <code>DeletionTaskId</code> parameter in <code>GetServiceLinkedRoleDeletionStatus</code> to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service.',
      operationId: 'POST_GetServiceLinkedRoleDeletionStatus',
    },
  })
