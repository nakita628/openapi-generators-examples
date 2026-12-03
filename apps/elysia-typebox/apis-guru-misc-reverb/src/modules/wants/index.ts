import { Elysia, t } from 'elysia'
import { WantsModel } from './model'

export const wants = new Elysia()
  .get('/wants', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['wants'],
      summary: 'A list of wanted items by the user',
      description: 'A list of wanted items by the user',
      operationId: 'getWants',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .put('/wants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WantsModel.putWantsByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['wants'],
      summary: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
      description: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
      operationId: 'putWantsById',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/wants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WantsModel.deleteWantsByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['wants'],
      summary: 'Unmark an item wanted.',
      description: 'Unmark an item wanted.',
      operationId: 'deleteWantsById',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
