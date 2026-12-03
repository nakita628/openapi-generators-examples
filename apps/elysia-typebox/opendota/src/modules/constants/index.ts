import { Elysia, t } from 'elysia'
import { ConstantsModel } from './model'

export const constants = new Elysia().get('/constants/:resource', ({ params }) => { throw new Error('Not implemented') }, {
  params: ConstantsModel.get_constants_by_resourceParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['constants'],
    summary: 'GET /constants',
    description: 'Get static game data mirrored from the dotaconstants repository.',
    operationId: 'get_constants_by_resource',
  },
})
