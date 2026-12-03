import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/groups/popular/episodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.GetProgrammesPopularQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Get programmes popular',
      description: 'Get programmes popular',
      operationId: 'Get_Programmes popular_',
    },
  })
  .get('/groups/:pid/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetEpisodesByGroupParams,
    query: GroupsModel.GetEpisodesByGroupQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Get episodes by group, brand or series',
      description: 'Get episodes by group, brand or series',
      operationId: 'Get_Episodes by group_',
    },
  })
