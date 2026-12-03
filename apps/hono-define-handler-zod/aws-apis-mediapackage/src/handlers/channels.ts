import { Hono } from 'hono'
import {
  putChannelsIdConfigureLogsHandler,
  getChannelsHandler,
  postChannelsHandler,
  getChannelsIdHandler,
  putChannelsIdHandler,
  deleteChannelsIdHandler,
  putChannelsIdCredentialsHandler,
  putChannelsIdIngestEndpointsIngestEndpointIdCredentialsHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .put(
    '/channels/:id/configure_logs',
    putChannelsIdConfigureLogsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels',
    getChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels',
    postChannelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:id',
    getChannelsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:id',
    putChannelsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:id',
    deleteChannelsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:id/credentials',
    putChannelsIdCredentialsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:id/ingest_endpoints/:ingest_endpoint_id/credentials',
    putChannelsIdIngestEndpointsIngestEndpointIdCredentialsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
