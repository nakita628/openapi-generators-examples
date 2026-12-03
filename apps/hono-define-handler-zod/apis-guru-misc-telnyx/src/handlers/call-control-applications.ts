import { Hono } from 'hono'
import {
  getCallControlApplicationsHandler,
  postCallControlApplicationsHandler,
  getCallControlApplicationsIdHandler,
  deleteCallControlApplicationsIdHandler,
  patchCallControlApplicationsIdHandler,
} from '../routes'

export const callControlApplicationsHandler = new Hono()
  .get(
    '/call_control_applications',
    getCallControlApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/call_control_applications',
    postCallControlApplicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call_control_applications/:id',
    getCallControlApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/call_control_applications/:id',
    deleteCallControlApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/call_control_applications/:id',
    patchCallControlApplicationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
