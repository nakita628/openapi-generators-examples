import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { HomeModel } from './model'

export const home = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/home/highlights', ({ query }) => { throw new Error('Not implemented') }, {
    query: HomeModel.GetProgrammeHighlightsQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Programmes (TLEOs)'],
      summary: 'Get programme highlights',
      description: 'Get programme highlights',
      operationId: 'Get_Programme highlights_',
    },
  })
