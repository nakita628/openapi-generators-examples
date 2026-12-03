import { Hono } from 'hono'
import {
  getCampaignHandler,
  postCampaignHandler,
  getCampaignIdHandler,
  deleteCampaignIdHandler,
  patchCampaignIdHandler,
} from '../routes'

export const campaignHandler = new Hono()
  .get(
    '/campaign',
    getCampaignHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaign',
    postCampaignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaign/:id',
    getCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/campaign/:id',
    deleteCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/campaign/:id',
    patchCampaignIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
