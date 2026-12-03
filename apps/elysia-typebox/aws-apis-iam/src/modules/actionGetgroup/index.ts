import { Elysia, t } from 'elysia'
import { ActionGetgroupModel } from './model'

export const actionGetgroup = new Elysia()
  .get('/#Action=GetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetgroupModel.GET_GetGroupQuery,
    headers: ActionGetgroupModel.GET_GetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.',
      operationId: 'GET_GetGroup',
    },
  })
  .post('/#Action=GetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetgroupModel.POST_GetGroupQuery,
    headers: ActionGetgroupModel.POST_GetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.',
      operationId: 'POST_GetGroup',
    },
  })
