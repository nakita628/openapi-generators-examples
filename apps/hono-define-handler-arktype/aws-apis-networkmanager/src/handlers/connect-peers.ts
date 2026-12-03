import { Hono } from 'hono'
import {
  getConnectPeersHandler,
  postConnectPeersHandler,
  getConnectPeersConnectPeerIdHandler,
  deleteConnectPeersConnectPeerIdHandler,
} from '../routes'

export const connectPeersHandler = new Hono()
  .get(
    '/connect-peers',
    getConnectPeersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connect-peers',
    postConnectPeersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connect-peers/:connectPeerId',
    getConnectPeersConnectPeerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connect-peers/:connectPeerId',
    deleteConnectPeersConnectPeerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
