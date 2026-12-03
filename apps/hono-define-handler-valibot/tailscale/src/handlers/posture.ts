import { Hono } from 'hono'
import {
  getPostureIntegrationsIdHandler,
  deletePostureIntegrationsIdHandler,
  patchPostureIntegrationsIdHandler,
} from '../routes'

export const postureHandler = new Hono()
  .get(
    '/posture/integrations/:id',
    getPostureIntegrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/posture/integrations/:id',
    deletePostureIntegrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/posture/integrations/:id',
    patchPostureIntegrationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
