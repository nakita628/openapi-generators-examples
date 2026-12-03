import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { ProgrammesModel } from './model'

export const programmes = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/programmes/:pid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProgrammesModel.GetProgrammesByParentPIDParams,
    query: ProgrammesModel.GetProgrammesByParentPIDQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Programmes (TLEOs)'],
      summary: 'Programme for a given pid.',
      description: 'Get the programme for a given programme identifier.',
      operationId: 'Get_Programmes by parent PID_',
    },
  })
  .get('/programmes/:pid/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProgrammesModel.GetEpisodesByParentPIDParams,
    query: ProgrammesModel.GetEpisodesByParentPIDQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Child episodes for a given programme pid.',
      description: 'Get the child episodes belonging to a given programme identifier.',
      operationId: 'Get_Episodes by parent PID_',
    },
  })
