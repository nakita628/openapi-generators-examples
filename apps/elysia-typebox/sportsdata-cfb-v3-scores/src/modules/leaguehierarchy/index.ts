import { Elysia } from 'elysia'
import { ConferenceSchema, TeamSchema } from '../../components/schemas'
import { LeaguehierarchyModel } from './model'

export const leaguehierarchy = new Elysia()
  .model({ Conference: ConferenceSchema, Team: TeamSchema })
  .get('/:format/LeagueHierarchy', ({ params }) => { throw new Error('Not implemented') }, {
    params: LeaguehierarchyModel.ConferenceHierarchyWithTeamsParams,
    response: { 200: LeaguehierarchyModel.ConferenceHierarchyWithTeamsResponse200 },
    detail: {
      tags: [],
      summary: 'Conference Hierarchy (with Teams)',
      operationId: 'ConferenceHierarchyWithTeams',
    },
  })
