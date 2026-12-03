import { Elysia } from 'elysia'
import { MaintenanceModel } from './model'

export const maintenance = new Elysia()
  .delete('/maintenance/subscribers/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: MaintenanceModel.deleteGCSubscribersParams,
    response: { 200: MaintenanceModel.deleteGCSubscribersResponse200 },
    detail: {
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      operationId: 'deleteGCSubscribers',
    },
  })
  .delete('/maintenance/analytics/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MaintenanceModel.deleteCampaignAnalyticsByTypeParams,
    body: MaintenanceModel.deleteCampaignAnalyticsByTypeBody,
    response: { 200: MaintenanceModel.deleteCampaignAnalyticsByTypeResponse200 },
    detail: {
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) campaign analytics.',
      operationId: 'deleteCampaignAnalyticsByType',
    },
  })
  .delete('/maintenance/subscriptions/unconfirmed', ({ body }) => { throw new Error('Not implemented') }, {
    body: MaintenanceModel.deleteUnconfirmedSubscriptionsBody,
    response: { 200: MaintenanceModel.deleteUnconfirmedSubscriptionsResponse200 },
    detail: {
      tags: ['Maintenance'],
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      operationId: 'deleteUnconfirmedSubscriptions',
    },
  })
