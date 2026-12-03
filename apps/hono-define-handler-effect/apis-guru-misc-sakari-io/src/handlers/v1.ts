import { Hono } from 'hono'
import {
  getV1AccountsAccountIdCampaignsHandler,
  postV1AccountsAccountIdCampaignsHandler,
  getV1AccountsAccountIdCampaignsCampaignIdHandler,
  putV1AccountsAccountIdCampaignsCampaignIdHandler,
  deleteV1AccountsAccountIdCampaignsCampaignIdHandler,
  getV1AccountsAccountIdContactsHandler,
  postV1AccountsAccountIdContactsHandler,
  getV1AccountsAccountIdContactsContactIdHandler,
  putV1AccountsAccountIdContactsContactIdHandler,
  deleteV1AccountsAccountIdContactsContactIdHandler,
  getV1AccountsAccountIdConversationsHandler,
  getV1AccountsAccountIdConversationsConversationIdHandler,
  putV1AccountsAccountIdConversationsConversationIdCloseHandler,
  getV1AccountsAccountIdMessagesHandler,
  postV1AccountsAccountIdMessagesHandler,
  getV1AccountsAccountIdMessagesMessageIdHandler,
  getV1AccountsAccountIdTemplatesHandler,
  postV1AccountsAccountIdTemplatesHandler,
  getV1AccountsAccountIdTemplatesTemplateIdHandler,
  putV1AccountsAccountIdTemplatesTemplateIdHandler,
  deleteV1AccountsAccountIdTemplatesTemplateIdHandler,
  getV1AccountsAccountIdWebhooksHandler,
  postV1AccountsAccountIdWebhooksHandler,
  deleteV1AccountsAccountIdWebhooksUrlHandler,
  postV1ToolsSharefileHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts/:accountId/campaigns',
    getV1AccountsAccountIdCampaignsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:accountId/campaigns',
    postV1AccountsAccountIdCampaignsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    getV1AccountsAccountIdCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    putV1AccountsAccountIdCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    deleteV1AccountsAccountIdCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/contacts',
    getV1AccountsAccountIdContactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:accountId/contacts',
    postV1AccountsAccountIdContactsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    getV1AccountsAccountIdContactsContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounts/:accountId/contacts/:contactId',
    putV1AccountsAccountIdContactsContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    deleteV1AccountsAccountIdContactsContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/conversations',
    getV1AccountsAccountIdConversationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/conversations/:conversationId',
    getV1AccountsAccountIdConversationsConversationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounts/:accountId/conversations/:conversationId/close',
    putV1AccountsAccountIdConversationsConversationIdCloseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/messages',
    getV1AccountsAccountIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:accountId/messages',
    postV1AccountsAccountIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/messages/:messageId',
    getV1AccountsAccountIdMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/templates',
    getV1AccountsAccountIdTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:accountId/templates',
    postV1AccountsAccountIdTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    getV1AccountsAccountIdTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounts/:accountId/templates/:templateId',
    putV1AccountsAccountIdTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    deleteV1AccountsAccountIdTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:accountId/webhooks',
    getV1AccountsAccountIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:accountId/webhooks',
    postV1AccountsAccountIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:accountId/webhooks/:url',
    deleteV1AccountsAccountIdWebhooksUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tools/sharefile',
    postV1ToolsSharefileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
