import { Elysia, t } from 'elysia'
import { ActionDeletegroupModel } from './model'

export const actionDeletegroup = new Elysia()
  .get('/#Action=DeleteGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletegroupModel.GET_DeleteGroupQuery,
    headers: ActionDeletegroupModel.GET_DeleteGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified IAM group. The group must not contain any users or have any attached policies.',
      operationId: 'GET_DeleteGroup',
    },
  })
  .post('/#Action=DeleteGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletegroupModel.POST_DeleteGroupQuery,
    headers: ActionDeletegroupModel.POST_DeleteGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified IAM group. The group must not contain any users or have any attached policies.',
      operationId: 'POST_DeleteGroup',
    },
  })
