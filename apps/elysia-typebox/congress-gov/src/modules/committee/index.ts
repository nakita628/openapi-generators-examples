import { Elysia, t } from 'elysia'
import {
  CommitteeBillsSchema,
  CommitteeCommunicationSchema,
  CommitteeDetailSchema,
  CommitteeHouseCommunicationSchema,
  CommitteeNominations2Schema,
  CommitteeReports2Schema,
  CommitteeSenateCommunicationSchema,
  CommitteesSchema,
  CommitteeBillSchema,
  CommitteeHistorySchema,
  CommitteeNominationsSchema,
  CommitteeReportsSchema,
  LatestActionSchema,
  NominationTypeSchema,
  ParentcommitteeSchema,
  SubcommitteesSchema,
} from '../../components/schemas'
import { CommitteeModel } from './model'

export const committee = new Elysia()
  .model({
    CommitteeBills: CommitteeBillsSchema,
    CommitteeCommunication: CommitteeCommunicationSchema,
    CommitteeDetail: CommitteeDetailSchema,
    CommitteeHouseCommunication: CommitteeHouseCommunicationSchema,
    CommitteeNominations2: CommitteeNominations2Schema,
    CommitteeReports2: CommitteeReports2Schema,
    CommitteeSenateCommunication: CommitteeSenateCommunicationSchema,
    Committees: CommitteesSchema,
    CommitteeBill: CommitteeBillSchema,
    CommitteeHistory: CommitteeHistorySchema,
    CommitteeNominations: CommitteeNominationsSchema,
    CommitteeReports: CommitteeReportsSchema,
    LatestAction: LatestActionSchema,
    NominationType: NominationTypeSchema,
    Parentcommittee: ParentcommitteeSchema,
    Subcommittees: SubcommitteesSchema,
  })
  .get('/committee', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommitteeModel.getCommitteesQuery,
    response: { 200: 'Committees', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary: 'Returns a list of congressional committees.',
      description: 'Returns a list of congressional committees.',
      operationId: 'getCommittees',
    },
  })
  .get('/committee/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteesByChamberParams,
    query: CommitteeModel.getCommitteesByChamberQuery,
    response: { 200: 'Committees', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified chamber.',
      description: 'Returns a list of congressional committees filtered by the specified chamber.',
      operationId: 'getCommitteesByChamber',
    },
  })
  .get('/committee/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteesByCongressParams,
    query: CommitteeModel.getCommitteesByCongressQuery,
    response: { 200: 'Committees', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified congress.',
      description: 'Returns a list of congressional committees filtered by the specified congress.',
      operationId: 'getCommitteesByCongress',
    },
  })
  .get('/committee/:congress/:committeeCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteesByCongressAndChamberParams,
    query: CommitteeModel.getCommitteesByCongressAndChamberQuery,
    response: { 200: 'Committees', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      description:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      operationId: 'getCommitteesByCongressAndChamber',
    },
  })
  .get('/committee/:congress/:committeeCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByChamberAndCodeParams,
    query: CommitteeModel.getCommitteeByChamberAndCodeQuery,
    response: { 200: 'CommitteeDetail', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary: 'Returns detailed information for a specified congressional committee.',
      description: 'Returns detailed information for a specified congressional committee.',
      operationId: 'getCommitteeByChamberAndCode',
    },
  })
  .get('/committee/:congress/:committeeCode/:committeeCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCongressChamberAndCodeParams,
    query: CommitteeModel.getCommitteeByCongressChamberAndCodeQuery,
    response: { 200: 'CommitteeDetail', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      description:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      operationId: 'getCommitteeByCongressChamberAndCode',
    },
  })
  .get('/committee/:congress/:committeeCode/bills', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeBillsParams,
    query: CommitteeModel.getCommitteeBillsQuery,
    response: { 200: 'CommitteeBills', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary:
        'Returns the list of legislation associated with the specified congressional committee.',
      description:
        'Returns the list of legislation associated with the specified congressional committee.',
      operationId: 'getCommitteeBills',
    },
  })
  .get('/committee/:congress/:committeeCode/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeReportsByCommitteeParams,
    query: CommitteeModel.getCommitteeReportsByCommitteeQuery,
    response: { 200: 'CommitteeReports2', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary:
        'Returns the list of committee reports associated with a specified congressional committee.',
      description:
        'Returns the list of committee reports associated with a specified congressional committee.',
      operationId: 'getCommitteeReportsByCommittee',
    },
  })
  .get('/committee/:congress/:committeeCode/nominations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeNominationsParams,
    query: CommitteeModel.getCommitteeNominationsQuery,
    response: { 200: 'CommitteeNominations2', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary:
        'Returns the list of nominations associated with a specified congressional committee.',
      description:
        'Returns the list of nominations associated with a specified congressional committee.',
      operationId: 'getCommitteeNominations',
    },
  })
  .get('/committee/:congress/:committeeCode/house-communication', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeHouseCommunicationsParams,
    query: CommitteeModel.getCommitteeHouseCommunicationsQuery,
    response: { 200: 'CommitteeHouseCommunication', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary:
        'Returns the list of House communications associated with a specified congressional committee.',
      description:
        'Returns the list of House communications associated with a specified congressional committee.',
      operationId: 'getCommitteeHouseCommunications',
    },
  })
  .get('/committee/:congress/:committeeCode/senate-communication', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeSenateCommunicationsParams,
    query: CommitteeModel.getCommitteeSenateCommunicationsQuery,
    response: { 200: 'CommitteeSenateCommunication', 400: t.Void() },
    detail: {
      tags: ['committee'],
      summary:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      description:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      operationId: 'getCommitteeSenateCommunications',
    },
  })
