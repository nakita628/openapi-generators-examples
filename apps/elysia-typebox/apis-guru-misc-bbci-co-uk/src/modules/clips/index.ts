import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { ClipsModel } from './model'

export const clips = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/clips/:pid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClipsModel.Get_Clips_Params,
    query: ClipsModel.Get_Clips_Query,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Get Clips',
      description: 'Get Clips',
      operationId: 'Get_Clips_',
    },
  })
