import { Elysia } from 'elysia'
import {
  DeletionIncidentSchema,
  DeletionIncidentChangeTypeSchema,
  DeletionIncidentsSchema,
  DeletionObjectSchema,
  IncidentDeletedAtSchema,
  IncidentDeletionReasonSchema,
  IncidentDeletionReasonDeletedSchema,
  IncidentDeletionReasonMergedSchema,
  IncidentDeletionReasonReplacedSchema,
  IncidentIDSchema,
  IncidentModifiedAtSchema,
  IncidentTypeSchema,
  LeagueIDSchema,
  MatchIDSchema,
  PlayerIDSchema,
  SerieIDSchema,
  TeamIDSchema,
  TournamentIDSchema,
  VideogameIDSchema,
} from '../../components/schemas'
import { DeletionsModel } from './model'

export const deletions = new Elysia()
  .model({
    DeletionIncident: DeletionIncidentSchema,
    DeletionIncidentChangeType: DeletionIncidentChangeTypeSchema,
    DeletionIncidents: DeletionIncidentsSchema,
    DeletionObject: DeletionObjectSchema,
    IncidentDeletedAt: IncidentDeletedAtSchema,
    IncidentDeletionReason: IncidentDeletionReasonSchema,
    IncidentDeletionReasonDeleted: IncidentDeletionReasonDeletedSchema,
    IncidentDeletionReasonMerged: IncidentDeletionReasonMergedSchema,
    IncidentDeletionReasonReplaced: IncidentDeletionReasonReplacedSchema,
    IncidentID: IncidentIDSchema,
    IncidentModifiedAt: IncidentModifiedAtSchema,
    IncidentType: IncidentTypeSchema,
    LeagueID: LeagueIDSchema,
    MatchID: MatchIDSchema,
    PlayerID: PlayerIDSchema,
    SerieID: SerieIDSchema,
    TeamID: TeamIDSchema,
    TournamentID: TournamentIDSchema,
    VideogameID: VideogameIDSchema,
  })
  .get('/deletions', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletionsModel.get_deletionsQuery,
    response: {
      200: 'DeletionIncidents',
      400: DeletionsModel.get_deletionsResponse400,
      401: DeletionsModel.get_deletionsResponse401,
      403: DeletionsModel.get_deletionsResponse403,
      404: DeletionsModel.get_deletionsResponse404,
      422: DeletionsModel.get_deletionsResponse422,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'List deletions',
      description: 'Get the latest deleted documents',
      operationId: 'get_deletions',
    },
  })
