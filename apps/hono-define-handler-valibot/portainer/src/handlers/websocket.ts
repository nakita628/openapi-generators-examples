import { Hono } from 'hono'
import {
  getWebsocketAttachHandler,
  getWebsocketExecHandler,
  getWebsocketKubernetesShellHandler,
  getWebsocketPodHandler,
} from '../routes'

export const websocketHandler = new Hono()
  .get(
    '/websocket/attach',
    getWebsocketAttachHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/websocket/exec',
    getWebsocketExecHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/websocket/kubernetes-shell',
    getWebsocketKubernetesShellHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/websocket/pod',
    getWebsocketPodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
