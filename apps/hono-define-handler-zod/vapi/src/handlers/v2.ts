import { Hono } from 'hono'
import {
  getV2CampaignHandler,
  postV2CampaignHandler,
  getV2CampaignIdHandler,
  deleteV2CampaignIdHandler,
  patchV2CampaignIdHandler,
  getV2CampaignIdContactsHandler,
  getV2PhoneNumberHandler,
  getV2KnowledgeBaseHandler,
  postV2KnowledgeBaseHandler,
  getV2KnowledgeBaseIdFileHandler,
  postV2KnowledgeBaseIdFileHandler,
  deleteV2KnowledgeBaseIdFileFileIdHandler,
  postV2KnowledgeBaseIdFileFileIdRetryHandler,
  getV2KnowledgeBaseIdHandler,
  deleteV2KnowledgeBaseIdHandler,
  patchV2KnowledgeBaseIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/campaign',
    getV2CampaignHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/campaign',
    postV2CampaignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/campaign/:id',
    getV2CampaignIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/campaign/:id',
    deleteV2CampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/campaign/:id',
    patchV2CampaignIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/campaign/:id/contacts',
    getV2CampaignIdContactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/phone-number',
    getV2PhoneNumberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/knowledge-base',
    getV2KnowledgeBaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/knowledge-base',
    postV2KnowledgeBaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/knowledge-base/:id/file',
    getV2KnowledgeBaseIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/knowledge-base/:id/file',
    postV2KnowledgeBaseIdFileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/knowledge-base/:id/file/:fileId',
    deleteV2KnowledgeBaseIdFileFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/knowledge-base/:id/file/:fileId/retry',
    postV2KnowledgeBaseIdFileFileIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/knowledge-base/:id',
    getV2KnowledgeBaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/knowledge-base/:id',
    deleteV2KnowledgeBaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/knowledge-base/:id',
    patchV2KnowledgeBaseIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
