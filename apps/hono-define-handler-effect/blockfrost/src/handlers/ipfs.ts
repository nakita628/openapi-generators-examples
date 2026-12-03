import { Hono } from 'hono'
import {
  postIpfsAddHandler,
  getIpfsGatewayIPFSPathHandler,
  postIpfsPinAddIPFSPathHandler,
  getIpfsPinListHandler,
  getIpfsPinListIPFSPathHandler,
  postIpfsPinRemoveIPFSPathHandler,
} from '../routes'

export const ipfsHandler = new Hono()
  .post(
    '/ipfs/add',
    postIpfsAddHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipfs/gateway/:IPFS_path',
    getIpfsGatewayIPFSPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipfs/pin/add/:IPFS_path',
    postIpfsPinAddIPFSPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipfs/pin/list',
    getIpfsPinListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipfs/pin/list/:IPFS_path',
    getIpfsPinListIPFSPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipfs/pin/remove/:IPFS_path',
    postIpfsPinRemoveIPFSPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
