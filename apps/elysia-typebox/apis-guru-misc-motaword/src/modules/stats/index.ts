import { Elysia } from 'elysia'
import {
  ClientProjectStatSchema,
  ClientProjectStatsSchema,
  ClientStatsSchema,
  ClientStringStatsSchema,
  CommissionStatsSchema,
  ErrorSchema,
  LanguagePairSchema,
  LanguageStringStatSchema,
  MonetarySchema,
  PopularLanguagePairsSchema,
  ReportFilterSchema,
  StatsSchema,
  VendorEarningStatsSchema,
  VendorProjectStatsSchema,
  VendorStatsSchema,
  VendorWordStatsSchema,
} from '../../components/schemas'
import { StatsModel } from './model'

export const stats = new Elysia()
  .model({
    ClientProjectStat: ClientProjectStatSchema,
    ClientProjectStats: ClientProjectStatsSchema,
    ClientStats: ClientStatsSchema,
    ClientStringStats: ClientStringStatsSchema,
    CommissionStats: CommissionStatsSchema,
    Error: ErrorSchema,
    LanguagePair: LanguagePairSchema,
    LanguageStringStat: LanguageStringStatSchema,
    Monetary: MonetarySchema,
    PopularLanguagePairs: PopularLanguagePairsSchema,
    ReportFilter: ReportFilterSchema,
    Stats: StatsSchema,
    VendorEarningStats: VendorEarningStatsSchema,
    VendorProjectStats: VendorProjectStatsSchema,
    VendorStats: VendorStatsSchema,
    VendorWordStats: VendorWordStatsSchema,
  })
  .get('/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Stats', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'View your account statistics',
      description: 'View your client and vendor statistics.',
      operationId: 'getStats',
    },
  })
  .get('/stats/commissions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CommissionStats', 401: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'Returns the total commissions stats.',
      operationId: 'getCommissionStats',
    },
  })
  .post('/stats/commissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportFilter',
    response: { 200: 'CommissionStats', 401: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'Returns the total commissions stats by report filter.',
      operationId: 'getCommissionStatsByFilter',
    },
  })
  .get('/stats/popular-pairs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PopularLanguagePairs', 404: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'View your popular language pairs',
      operationId: 'getPopularPairs',
    },
  })
  .get('/stats/projects', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ClientProjectStats', 404: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'View your project statistics',
      operationId: 'getProjectStats',
    },
  })
  .get('/stats/strings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ClientStringStats', 404: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'View your translation statistics',
      operationId: 'getStringStats',
    },
  })
  .get('/:userId/stats', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getUserStatsParams,
    response: { 200: 'Stats', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary:
        'Returns a user\'s client and vendor statistics. This used to be called "summary" (\\@deprecated).',
      operationId: 'getUserStats',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
  .get('/:userId/stats/popular-pairs', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getUserPopularPairsParams,
    response: { 200: 'PopularLanguagePairs', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Returns the language pairs that the user has ordered most.',
      operationId: 'getUserPopularPairs',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
  .get('/:userId/stats/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getUserProjectStatsParams,
    response: { 200: 'ClientProjectStats', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: "Returns a user's project statistics.",
      operationId: 'getUserProjectStats',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
