import { Hono } from 'hono'
import {
  getBehaviorsHandler,
  postBehaviorsHandler,
  getBehaviorsFoldersPathHandler,
  postBehaviorsWebhookTestHandler,
  getBehaviorsIdHandler,
  deleteBehaviorsIdHandler,
  patchBehaviorsIdHandler,
} from '../routes'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    getBehaviorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/behaviors',
    postBehaviorsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/behaviors/folders/:path',
    getBehaviorsFoldersPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/behaviors/webhook/test',
    postBehaviorsWebhookTestHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/behaviors/:id',
    getBehaviorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/behaviors/:id',
    deleteBehaviorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/behaviors/:id',
    patchBehaviorsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
