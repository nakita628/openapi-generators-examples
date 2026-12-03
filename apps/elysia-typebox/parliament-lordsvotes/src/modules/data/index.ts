import { Elysia, t } from 'elysia'
import {
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberViewModelSchema,
  MemberVotingRecordViewModelSchema,
  PartyVoteResultViewModelSchema,
} from '../../components/schemas'
import { DataModel } from './model'

export const data = new Elysia()
  .model({
    DivisionGroupByPartyViewModel: DivisionGroupByPartyViewModelSchema,
    DivisionViewModel: DivisionViewModelSchema,
    MemberViewModel: MemberViewModelSchema,
    MemberVotingRecordViewModel: MemberVotingRecordViewModelSchema,
    PartyVoteResultViewModel: PartyVoteResultViewModelSchema,
  })
  .get('/data/Divisions/groupedbyparty', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.getDataDivisionsGroupedbypartyQuery,
    response: { 200: 'DivisionGroupByPartyViewModel', 400: t.Void() },
    detail: {
      tags: ['Divisions'],
      summary: 'Return Divisions results grouped by party',
      description: 'Get a list of Divisions which contain grouped by party',
      operationId: 'getDataDivisionsGroupedbyparty',
    },
  })
  .get('/data/Divisions/membervoting', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.getDataDivisionsMembervotingQuery,
    response: { 200: 'MemberVotingRecordViewModel', 400: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Divisions'],
      summary: 'Return voting records for a Member',
      description: 'Get a list of voting records for a Member.',
      operationId: 'getDataDivisionsMembervoting',
    },
  })
  .get('/data/Divisions/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.getDataDivisionsSearchQuery,
    response: { 200: DataModel.getDataDivisionsSearchResponse200, 400: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Divisions'],
      summary: 'Return a list of Divisions',
      description: 'Get a list of Divisions which meet the specified criteria.',
      operationId: 'getDataDivisionsSearch',
    },
  })
  .get('/data/Divisions/searchTotalResults', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.getDataDivisionsSearchTotalResultsQuery,
    response: { 200: DataModel.getDataDivisionsSearchTotalResultsResponse200, 400: t.Void() },
    detail: {
      tags: ['Divisions'],
      summary: 'Return total results count',
      description:
        'Get total count of Divisions meeting the specified query, useful for paging lists etc...',
      operationId: 'getDataDivisionsSearchTotalResults',
    },
  })
  .get('/data/Divisions/:divisionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataModel.getDataDivisionsByDivisionIdParams,
    response: { 200: 'DivisionViewModel', 400: t.Void(), 404: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Divisions'],
      summary: 'Return a Division',
      description: 'Get a single Division which has the Id specified.',
      operationId: 'getDataDivisionsByDivisionId',
    },
  })
