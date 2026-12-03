import { Elysia, t } from 'elysia'
import { ActionListstackinstanceresourcedriftsModel } from './model'

export const actionListstackinstanceresourcedrifts = new Elysia()
  .get('/#Action=ListStackInstanceResourceDrifts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstackinstanceresourcedriftsModel.GET_ListStackInstanceResourceDriftsQuery,
    headers: ActionListstackinstanceresourcedriftsModel.GET_ListStackInstanceResourceDriftsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
      operationId: 'GET_ListStackInstanceResourceDrifts',
    },
  })
  .post('/#Action=ListStackInstanceResourceDrifts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstackinstanceresourcedriftsModel.POST_ListStackInstanceResourceDriftsQuery,
    headers: ActionListstackinstanceresourcedriftsModel.POST_ListStackInstanceResourceDriftsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
      operationId: 'POST_ListStackInstanceResourceDrifts',
    },
  })
