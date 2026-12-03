import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { EpisodesModel } from './model'

export const episodes = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/episodes/:pid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.GetProgrammeByPIDParams,
    query: EpisodesModel.GetProgrammeByPIDQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Episode for a given pid.',
      description: 'Get the episode for a given episode identifier.',
      operationId: 'Get_Programme by PID_',
    },
  })
  .get('/episodes/:pid/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.Get_Onward_JourneyParams,
    query: EpisodesModel.Get_Onward_JourneyQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Get Onward Journey',
      description: 'Get Onward Journey (next programme)',
      operationId: 'Get_Onward_Journey',
    },
  })
  .get('/episodes/:pid/postrolls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.getPostRollsParams,
    query: EpisodesModel.getPostRollsQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Get Follow-ups (post-rolls)',
      description: 'Get Follow-ups (post-rolls)',
      operationId: 'getPostRolls',
    },
  })
  .get('/episodes/:pid/prerolls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.GetTrailersPreRollsParams,
    query: EpisodesModel.GetTrailersPreRollsQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Get Trailers (pre-rolls)',
      description: 'Get Trailers (pre-rolls)',
      operationId: 'Get_Trailers (pre-rolls)_',
    },
  })
  .get('/episodes/:pid/recommendations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.GetProgrammeRecommendationsParams,
    query: EpisodesModel.GetProgrammeRecommendationsQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'Get programme recommendations',
      description: 'Get programme recommendations',
      operationId: 'Get_Programme recommendations_',
    },
  })
