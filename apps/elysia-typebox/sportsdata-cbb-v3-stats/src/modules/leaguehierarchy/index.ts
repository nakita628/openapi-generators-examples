import { Elysia } from 'elysia'
import { ConferenceSchema, StadiumSchema, TeamSchema } from '../../components/schemas'
import { LeaguehierarchyModel } from './model'

export const leaguehierarchy = new Elysia()
  .model({ Conference: ConferenceSchema, Stadium: StadiumSchema, Team: TeamSchema })
  .get('/:format/LeagueHierarchy', ({ params }) => { throw new Error('Not implemented') }, {
    params: LeaguehierarchyModel.LeagueHierarchyParams,
    response: { 200: LeaguehierarchyModel.LeagueHierarchyResponse200 },
    detail: { tags: [], summary: 'League Hierarchy', operationId: 'LeagueHierarchy' },
  })
