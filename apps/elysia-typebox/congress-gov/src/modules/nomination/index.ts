import { Elysia, t } from 'elysia'
import {
  ActivitySchema,
  Nomination2Schema,
  NominationActionsSchema,
  NominationCommitteesSchema,
  NominationHearing2Schema,
  NominationNomineeSchema,
  NominationsSchema,
  LatestNominationActionSchema,
  NominationSchema,
  NominationCommitteeSchema,
  NominationHearingSchema,
  NominationTypeSchema,
  NomineeSchema,
  NomineeActionSchema,
  SenatecommitteeSchema,
} from '../../components/schemas'
import { NominationModel } from './model'

export const nomination = new Elysia()
  .model({
    Activity: ActivitySchema,
    Nomination2: Nomination2Schema,
    NominationActions: NominationActionsSchema,
    NominationCommittees: NominationCommitteesSchema,
    NominationHearing2: NominationHearing2Schema,
    NominationNominee: NominationNomineeSchema,
    Nominations: NominationsSchema,
    LatestNominationAction: LatestNominationActionSchema,
    Nomination: NominationSchema,
    NominationCommittee: NominationCommitteeSchema,
    NominationHearing: NominationHearingSchema,
    NominationType: NominationTypeSchema,
    Nominee: NomineeSchema,
    NomineeAction: NomineeActionSchema,
    Senatecommittee: SenatecommitteeSchema,
  })
  .get('/nomination', ({ query }) => { throw new Error('Not implemented') }, {
    query: NominationModel.getNominationsQuery,
    response: { 200: 'Nominations', 400: t.Void() },
    detail: {
      tags: ['nomination'],
      summary: 'Returns a list of nominations sorted by date received from the President.',
      description: 'Returns a list of nominations sorted by date received from the President.',
      operationId: 'getNominations',
    },
  })
  .get('/nomination/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NominationModel.getNominationsByCongressParams,
    query: NominationModel.getNominationsByCongressQuery,
    response: { 200: 'Nominations', 400: t.Void() },
    detail: {
      tags: ['nomination'],
      summary:
        'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
      description:
        'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
      operationId: 'getNominationsByCongress',
    },
  })
  .get('/nomination/:congress/:nominationNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NominationModel.getNominationByCongressAndNumberParams,
    query: NominationModel.getNominationByCongressAndNumberQuery,
    response: { 200: 'Nomination2', 400: t.Void() },
    detail: {
      tags: ['nomination'],
      summary: 'Returns detailed information for a specified nomination.',
      description: 'Returns detailed information for a specified nomination.',
      operationId: 'getNominationByCongressAndNumber',
    },
  })
  .get('/nomination/:congress/:nominationNumber/:ordinal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NominationModel.getNomineesForNominationPositionParams,
    query: NominationModel.getNomineesForNominationPositionQuery,
    response: { 200: 'NominationNominee', 400: t.Void() },
    detail: {
      tags: ['nomination'],
      summary: 'Returns the list of nominees for a position within the nomination.',
      description: 'Returns the list of nominees for a position within the nomination.',
      operationId: 'getNomineesForNominationPosition',
    },
  })
  .get('/nomination/:congress/:nominationNumber/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NominationModel.getNominationActionsParams,
    query: NominationModel.getNominationActionsQuery,
    response: { 200: 'NominationActions', 400: t.Void() },
    detail: {
      tags: ['nomination'],
      summary: 'Returns the list of actions on a specified nomination.',
      description: 'Returns the list of actions on a specified nomination.',
      operationId: 'getNominationActions',
    },
  })
  .get('/nomination/:congress/:nominationNumber/committees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NominationModel.getNominationCommitteesParams,
    query: NominationModel.getNominationCommitteesQuery,
    response: { 200: 'NominationCommittees', 400: t.Void() },
    detail: {
      tags: ['nomination'],
      summary: 'Returns the list of committees associated with a specified nomination.',
      description: 'Returns the list of committees associated with a specified nomination.',
      operationId: 'getNominationCommittees',
    },
  })
  .get('/nomination/:congress/:nominationNumber/hearings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NominationModel.getNominationHearingsParams,
    query: NominationModel.getNominationHearingsQuery,
    response: { 200: 'NominationHearing2', 400: t.Void() },
    detail: {
      tags: ['nomination'],
      summary: 'Returns the list of printed hearings associated with a specified nomination.',
      description: 'Returns the list of printed associated with a specified nomination.',
      operationId: 'getNominationHearings',
    },
  })
