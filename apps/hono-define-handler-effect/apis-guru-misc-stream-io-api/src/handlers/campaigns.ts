import { Hono } from 'hono'
import {
  getCampaignsHandler,
  postCampaignsHandler,
  putCampaignsIdHandler,
  deleteCampaignsIdHandler,
  patchCampaignsIdResumeHandler,
  patchCampaignsIdScheduleHandler,
  patchCampaignsIdStopHandler,
  postCampaignsIdTestHandler,
} from '../routes'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    getCampaignsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns',
    postCampaignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/campaigns/:id',
    putCampaignsIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/campaigns/:id',
    deleteCampaignsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/campaigns/:id/resume',
    patchCampaignsIdResumeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/campaigns/:id/schedule',
    patchCampaignsIdScheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/campaigns/:id/stop',
    patchCampaignsIdStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:id/test',
    postCampaignsIdTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
