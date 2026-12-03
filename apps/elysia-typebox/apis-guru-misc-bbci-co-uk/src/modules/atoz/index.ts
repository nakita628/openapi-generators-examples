import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { AtozModel } from './model'

export const atoz = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/atoz/:letter/programmes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AtozModel.GetProgrammesAtoZSearchParams,
    query: AtozModel.GetProgrammesAtoZSearchQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['A to Z'],
      summary: 'Programmes by initial title character',
      description: 'Get the Programmes whose title begins with the given initial character.',
      operationId: 'Get_Programmes AtoZ search_',
    },
  })
