import { Hono } from 'hono'
import {
  getConnectionHandler,
  postConnectionHandler,
  getConnectionConnectionIdHandler,
  deleteConnectionConnectionIdHandler,
  postConnectionMetadataHandler,
  patchConnectionMetadataHandler,
  postConnectionConnectionIdMetadataHandler,
  patchConnectionConnectionIdMetadataHandler,
} from '../routes'

export const connectionHandler = new Hono()
  .get(
    '/connection',
    getConnectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connection',
    postConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connection/:connectionId',
    getConnectionConnectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connection/:connectionId',
    deleteConnectionConnectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connection/metadata',
    postConnectionMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/connection/metadata',
    patchConnectionMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connection/:connectionId/metadata',
    postConnectionConnectionIdMetadataHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/connection/:connectionId/metadata',
    patchConnectionConnectionIdMetadataHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
