import { Elysia, t } from 'elysia'
import { TeamModel } from './model'

export const team = new Elysia()
  .get('/team/credit-usage', () => { throw new Error('Not implemented') }, {
    response: {
      200: TeamModel.getCreditUsageResponse200,
      404: TeamModel.getCreditUsageResponse404,
      500: TeamModel.getCreditUsageResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get remaining credits for the authenticated team',
      operationId: 'getCreditUsage',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/team/credit-usage/historical', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamModel.getHistoricalCreditUsageQuery,
    response: {
      200: TeamModel.getHistoricalCreditUsageResponse200,
      500: TeamModel.getHistoricalCreditUsageResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get historical credit usage for the authenticated team',
      operationId: 'getHistoricalCreditUsage',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/team/token-usage', () => { throw new Error('Not implemented') }, {
    response: {
      200: TeamModel.getTokenUsageResponse200,
      404: TeamModel.getTokenUsageResponse404,
      500: TeamModel.getTokenUsageResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get remaining tokens for the authenticated team (Extract only)',
      operationId: 'getTokenUsage',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/team/token-usage/historical', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamModel.getHistoricalTokenUsageQuery,
    response: {
      200: TeamModel.getHistoricalTokenUsageResponse200,
      500: TeamModel.getHistoricalTokenUsageResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get historical token usage for the authenticated team (Extract only)',
      operationId: 'getHistoricalTokenUsage',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/team/queue-status', () => { throw new Error('Not implemented') }, {
    response: { 200: TeamModel.getQueueStatusResponse200 },
    detail: {
      tags: ['Miscellaneous'],
      summary: "Metrics about your team's scrape queue",
      operationId: 'getQueueStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/team/activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamModel.getActivityQuery,
    response: { 200: TeamModel.getActivityResponse200 },
    detail: {
      tags: ['Account'],
      summary: 'List recent API activity',
      description:
        "Lists your team's recent API activity from the last 24 hours. Returns metadata about each job including the job ID, which can be used with the corresponding GET endpoint (e.g. GET /crawl/{id}) to retrieve full results. Supports cursor-based pagination and filtering by endpoint.",
      operationId: 'getActivity',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/team/threat-protection', () => { throw new Error('Not implemented') }, {
    response: { 200: TeamModel.getThreatProtectionResponse200, 403: t.Void() },
    detail: {
      tags: ['Threat Protection'],
      summary: "Get the team's threat protection policy",
      operationId: 'getThreatProtection',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/team/threat-protection', ({ body }) => { throw new Error('Not implemented') }, {
    body: TeamModel.updateThreatProtectionBody,
    response: { 200: TeamModel.updateThreatProtectionResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Threat Protection'],
      summary: "Update the team's threat protection policy",
      description:
        'Full-document update. Unspecified fields reset to defaults. Enterprise feature, team admins only.',
      operationId: 'updateThreatProtection',
      security: [{ bearerAuth: [] }],
    },
  })
