import { Hono } from 'hono'
import {
  getNodesHandler,
  getNodesNodeIDHandler,
  postNodesNodeIDHandler,
  getNodesNodeIDSandboxesHandler,
} from '../routes'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    getNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:nodeID',
    getNodesNodeIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:nodeID',
    postNodesNodeIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:nodeID/sandboxes',
    getNodesNodeIDSandboxesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
