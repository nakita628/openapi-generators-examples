import { Elysia, t } from 'elysia'
import {
  CommitteePrintSchema,
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
  AssociatedBillSchema,
  CommitteePrintCommitteesSchema,
  CommitteePrintTextSchema,
  CommitteePrintsSchema,
} from '../../components/schemas'
import { CommitteePrintModel } from './model'

export const committeePrint = new Elysia()
  .model({
    CommitteePrint: CommitteePrintSchema,
    CommitteePrintDetail: CommitteePrintDetailSchema,
    CommitteePrintDetailText: CommitteePrintDetailTextSchema,
    AssociatedBill: AssociatedBillSchema,
    CommitteePrintCommittees: CommitteePrintCommitteesSchema,
    CommitteePrintText: CommitteePrintTextSchema,
    CommitteePrints: CommitteePrintsSchema,
  })
  .get('/committee-print', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommitteePrintModel.getCommitteePrintsQuery,
    response: { 200: 'CommitteePrint', 400: t.Void() },
    detail: {
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints.',
      description: 'Returns a list of committee prints.',
      operationId: 'getCommitteePrints',
    },
  })
  .get('/committee-print/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteePrintModel.getCommitteePrintsByCongressParams,
    query: CommitteePrintModel.getCommitteePrintsByCongressQuery,
    response: { 200: 'CommitteePrint', 400: t.Void() },
    detail: {
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints filtered by the specified congress.',
      description: 'Returns a list of committee prints filtered by the specified congress.',
      operationId: 'getCommitteePrintsByCongress',
    },
  })
  .get('/committee-print/:congress/:chamber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteePrintModel.getCommitteePrintsByCongressAndChamberParams,
    query: CommitteePrintModel.getCommitteePrintsByCongressAndChamberQuery,
    response: { 200: 'CommitteePrint', 400: t.Void() },
    detail: {
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints filtered by the specified congress and chamber.',
      description:
        'Returns a list of committee prints filtered by the specified congress and chamber.',
      operationId: 'getCommitteePrintsByCongressAndChamber',
    },
  })
  .get('/committee-print/:congress/:chamber/:jacketNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteePrintModel.getCommitteePrintByCongressChamberAndJacketNumberParams,
    query: CommitteePrintModel.getCommitteePrintByCongressChamberAndJacketNumberQuery,
    response: { 200: 'CommitteePrintDetail', 400: t.Void() },
    detail: {
      tags: ['committee-print'],
      summary: 'Returns detailed information for a specified committee print.',
      description: 'Returns detailed information for a specified committee print.',
      operationId: 'getCommitteePrintByCongressChamberAndJacketNumber',
    },
  })
  .get('/committee-print/:congress/:chamber/:jacketNumber/text', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteePrintModel.getCommitteePrintTextParams,
    query: CommitteePrintModel.getCommitteePrintTextQuery,
    response: { 200: 'CommitteePrintDetailText', 400: t.Void() },
    detail: {
      tags: ['committee-print'],
      summary: 'Returns the list of texts for a specified committee print.',
      description: 'Returns the list of texts for a specified committee print.',
      operationId: 'getCommitteePrintText',
    },
  })
