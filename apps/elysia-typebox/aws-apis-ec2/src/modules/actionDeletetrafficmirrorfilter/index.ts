import { Elysia, t } from 'elysia'
import { ActionDeletetrafficmirrorfilterModel } from './model'

export const actionDeletetrafficmirrorfilter = new Elysia()
  .get('/#Action=DeleteTrafficMirrorFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrorfilterModel.GET_DeleteTrafficMirrorFilterQuery,
    headers: ActionDeletetrafficmirrorfilterModel.GET_DeleteTrafficMirrorFilterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified Traffic Mirror filter.</p> <p>You cannot delete a Traffic Mirror filter that is in use by a Traffic Mirror session.</p>',
      operationId: 'GET_DeleteTrafficMirrorFilter',
    },
  })
  .post('/#Action=DeleteTrafficMirrorFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrorfilterModel.POST_DeleteTrafficMirrorFilterQuery,
    headers: ActionDeletetrafficmirrorfilterModel.POST_DeleteTrafficMirrorFilterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified Traffic Mirror filter.</p> <p>You cannot delete a Traffic Mirror filter that is in use by a Traffic Mirror session.</p>',
      operationId: 'POST_DeleteTrafficMirrorFilter',
    },
  })
