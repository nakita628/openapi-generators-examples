import { Elysia } from 'elysia'
import {
  LocalizationSchema,
  LocalizationInfoSchema,
  VisibleAccountsSchema,
} from '../../components/schemas'
import { SyncModel } from './model'

export const sync = new Elysia()
  .model({
    Localization: LocalizationSchema,
    LocalizationInfo: LocalizationInfoSchema,
    VisibleAccounts: VisibleAccountsSchema,
  })
  .patch('/sync/commerce/config/ui/accounts/platform/:commerceKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SyncModel.updateVisibleAccountsSyncFlowParams,
    body: 'VisibleAccounts',
    response: { 200: 'VisibleAccounts' },
    detail: {
      tags: ['Sync flow preferences'],
      summary: 'Update the visible accounts on Sync Flow',
      description: 'To enable update of accounts visible preferences set on Sync Flow.',
      operationId: 'update-visible-accounts-sync-flow',
    },
  })
  .get('/sync/commerce/config/ui/text', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocalizationInfo' },
    detail: {
      tags: ['Sync flow preferences'],
      summary: 'Retrieve preferences for text fields on Sync Flow',
      description: 'To enable retrieval of preferences set for the text fields on Sync Flow.',
      operationId: 'get-config-text-sync-flow',
    },
  })
  .patch('/sync/commerce/config/ui/text', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LocalizationInfo',
    response: { 200: 'LocalizationInfo' },
    detail: {
      tags: ['Sync flow preferences'],
      summary: 'Update preferences for text fields on sync flow',
      description: 'To enable update of preferences set for the text fields on sync flow.',
      operationId: 'update-config-text-sync-flow',
    },
  })
