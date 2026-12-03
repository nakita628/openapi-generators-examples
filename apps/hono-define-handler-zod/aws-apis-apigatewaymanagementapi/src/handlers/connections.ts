import { Hono } from 'hono'
import {
  getConnectionsConnectionIdHandler,
  postConnectionsConnectionIdHandler,
  deleteConnectionsConnectionIdHandler,
} from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/@connections/:connectionId',
    getConnectionsConnectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/@connections/:connectionId',
    postConnectionsConnectionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/@connections/:connectionId',
    deleteConnectionsConnectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
