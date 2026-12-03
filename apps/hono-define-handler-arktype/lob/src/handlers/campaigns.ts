import { Hono } from 'hono'
import {
  getCampaignsHandler,
  postCampaignsHandler,
  getCampaignsCmpIdHandler,
  deleteCampaignsCmpIdHandler,
  patchCampaignsCmpIdHandler,
  postCampaignsCmpIdSendHandler,
} from '../routes'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    getCampaignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns',
    postCampaignsHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/:cmp_id',
    getCampaignsCmpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/campaigns/:cmp_id',
    deleteCampaignsCmpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/campaigns/:cmp_id',
    patchCampaignsCmpIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:cmp_id/send',
    postCampaignsCmpIdSendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
