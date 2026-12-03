import { Elysia } from 'elysia'
import { StatsModel } from './model'

export const stats = new Elysia()
  .get('/stats/summary', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_summaryResponse200,
      401: StatsModel.get_metrics_summaryResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get overview of Pi-hole activity',
      description: 'Request various query, system, and FTL properties\n',
      operationId: 'get_metrics_summary',
    },
  })
  .get('/stats/database/summary', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_database_summaryResponse200,
      401: StatsModel.get_metrics_database_summaryResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get database content details',
      description: 'Request various database content details\n',
      operationId: 'get_metrics_database_summary',
    },
  })
  .get('/stats/upstreams', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_upstreamsResponse200,
      401: StatsModel.get_metrics_upstreamsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: "Get metrics about Pi-hole's upstream destinations",
      description: 'Request upstream metrics\n',
      operationId: 'get_metrics_upstreams',
    },
  })
  .get('/stats/database/upstreams', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_upstreams_databaseResponse200,
      401: StatsModel.get_metrics_upstreams_databaseResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: "Get metrics about Pi-hole's upstream destinations (long-term database)",
      description: 'Request upstream metrics (long-term database)\n',
      operationId: 'get_metrics_upstreams_database',
    },
  })
  .get('/stats/top_domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.get_metrics_top_domainsQuery,
    response: {
      200: StatsModel.get_metrics_top_domainsResponse200,
      401: StatsModel.get_metrics_top_domainsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get top domains',
      description: 'Request top domains\n',
      operationId: 'get_metrics_top_domains',
    },
  })
  .get('/stats/database/top_domains', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_database_top_domainsResponse200,
      401: StatsModel.get_metrics_database_top_domainsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get top domains (long-term database)',
      description: 'Request top domains\n',
      operationId: 'get_metrics_database_top_domains',
    },
  })
  .get('/stats/top_clients', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_top_clientsResponse200,
      401: StatsModel.get_metrics_top_clientsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get top clients',
      description: 'Request top clients\n',
      operationId: 'get_metrics_top_clients',
    },
  })
  .get('/stats/database/top_clients', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_database_top_clientsResponse200,
      401: StatsModel.get_metrics_database_top_clientsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get top clients (long-term database)',
      description: 'Request top clients\n',
      operationId: 'get_metrics_database_top_clients',
    },
  })
  .get('/stats/query_types', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_query_typesResponse200,
      401: StatsModel.get_metrics_query_typesResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get query types',
      description: 'Request query types\n',
      operationId: 'get_metrics_query_types',
    },
  })
  .get('/stats/database/query_types', () => { throw new Error('Not implemented') }, {
    response: {
      200: StatsModel.get_metrics_database_query_typesResponse200,
      401: StatsModel.get_metrics_database_query_typesResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get query types (long-term database)',
      description: 'Request query types\n',
      operationId: 'get_metrics_database_query_types',
    },
  })
  .get('/stats/recent_blocked', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.get_metrics_recent_blockedQuery,
    response: {
      200: StatsModel.get_metrics_recent_blockedResponse200,
      401: StatsModel.get_metrics_recent_blockedResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get most recently blocked domain',
      description: 'Request most recently blocked domain\n',
      operationId: 'get_metrics_recent_blocked',
    },
  })
