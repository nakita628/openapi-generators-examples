import { Elysia, t } from 'elysia'
import { ActionDeleteplatformversionModel } from './model'

export const actionDeleteplatformversion = new Elysia()
  .get('/#Action=DeletePlatformVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteplatformversionModel.GET_DeletePlatformVersionQuery,
    headers: ActionDeleteplatformversionModel.GET_DeletePlatformVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified version of a custom platform.',
      operationId: 'GET_DeletePlatformVersion',
    },
  })
  .post('/#Action=DeletePlatformVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteplatformversionModel.POST_DeletePlatformVersionQuery,
    headers: ActionDeleteplatformversionModel.POST_DeletePlatformVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified version of a custom platform.',
      operationId: 'POST_DeletePlatformVersion',
    },
  })
