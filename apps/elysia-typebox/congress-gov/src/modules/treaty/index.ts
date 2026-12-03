import { Elysia, t } from 'elysia'
import {
  Treaty2Schema,
  TreatyActionsSchema,
  TreatyCommitteesSchema,
  TreatyDetailSchema,
  SenatecommitteeSchema,
  TreatySchema,
  TreatyActionSchema,
  TreatyCommitteeSchema,
  TreatySubcommitteeSchema,
} from '../../components/schemas'
import { TreatyModel } from './model'

export const treaty = new Elysia()
  .model({
    Treaty2: Treaty2Schema,
    TreatyActions: TreatyActionsSchema,
    TreatyCommittees: TreatyCommitteesSchema,
    TreatyDetail: TreatyDetailSchema,
    Senatecommittee: SenatecommitteeSchema,
    Treaty: TreatySchema,
    TreatyAction: TreatyActionSchema,
    TreatyCommittee: TreatyCommitteeSchema,
    TreatySubcommittee: TreatySubcommitteeSchema,
  })
  .get('/treaty', ({ query }) => { throw new Error('Not implemented') }, {
    query: TreatyModel.getTreatiesQuery,
    response: { 200: 'Treaty2', 400: t.Void() },
    detail: {
      tags: ['treaty'],
      summary: 'Returns a list of treaties sorted by date of last update.',
      description: 'Returns a list of treaties sorted by date of last update.',
      operationId: 'getTreaties',
    },
  })
  .get('/treaty/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TreatyModel.getTreatiesByCongressParams,
    query: TreatyModel.getTreatiesByCongressQuery,
    response: { 200: 'Treaty2', 400: t.Void() },
    detail: {
      tags: ['treaty'],
      summary:
        'Returns a list of treaties for the specified congress, sorted by date of last update.',
      description:
        'Returns a list of treaties for the specified congress, sorted by date of last update.',
      operationId: 'getTreatiesByCongress',
    },
  })
  .get('/treaty/:congress/:treatyNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TreatyModel.getTreatyByCongressAndNumberParams,
    query: TreatyModel.getTreatyByCongressAndNumberQuery,
    response: { 200: 'TreatyDetail', 400: t.Void() },
    detail: {
      tags: ['treaty'],
      summary: 'Returns detailed information for a specified treaty.',
      description: 'Returns detailed information for a specified treaty.',
      operationId: 'getTreatyByCongressAndNumber',
    },
  })
  .get('/treaty/:congress/:treatyNumber/:treatySuffix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TreatyModel.getTreatyPartitionParams,
    query: TreatyModel.getTreatyPartitionQuery,
    response: { 200: 'TreatyDetail', 400: t.Void() },
    detail: {
      tags: ['treaty'],
      summary: 'Returns detailed information for a specified partitioned treaty.',
      description: 'Returns detailed information for a specified partitioned treaty.',
      operationId: 'getTreatyPartition',
    },
  })
  .get('/treaty/:congress/:treatyNumber/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TreatyModel.getTreatyActionsParams,
    query: TreatyModel.getTreatyActionsQuery,
    response: { 200: 'TreatyActions', 400: t.Void() },
    detail: {
      tags: ['treaty'],
      summary: 'Returns the list of actions on a specified treaty.',
      description: 'Returns the list of actions on a specified treaty.',
      operationId: 'getTreatyActions',
    },
  })
  .get('/treaty/:congress/:treatyNumber/:treatySuffix/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TreatyModel.getTreatyPartitionActionsParams,
    query: TreatyModel.getTreatyPartitionActionsQuery,
    response: { 200: 'TreatyActions', 400: t.Void() },
    detail: {
      tags: ['treaty'],
      summary: 'Returns the list of actions on a specified partitioned treaty.',
      description: 'Returns the list of actions on a specified partitioned treaty.',
      operationId: 'getTreatyPartitionActions',
    },
  })
  .get('/treaty/:congress/:treatyNumber/committees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TreatyModel.getTreatyCommitteesParams,
    query: TreatyModel.getTreatyCommitteesQuery,
    response: { 200: 'TreatyCommittees', 400: t.Void() },
    detail: {
      tags: ['treaty'],
      summary: 'Returns the list of committees associated with a specified treaty.',
      description: 'Returns the list of committees associated with a specified treaty.',
      operationId: 'getTreatyCommittees',
    },
  })
