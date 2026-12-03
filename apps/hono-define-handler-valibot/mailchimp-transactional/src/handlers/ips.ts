import { Hono } from 'hono'
import {
  postIpsListHandler,
  postIpsInfoHandler,
  postIpsProvisionHandler,
  postIpsStartWarmupHandler,
  postIpsCancelWarmupHandler,
  postIpsSetPoolHandler,
  postIpsDeleteHandler,
  postIpsListPoolsHandler,
  postIpsPoolInfoHandler,
  postIpsCreatePoolHandler,
  postIpsDeletePoolHandler,
  postIpsCheckCustomDnsHandler,
  postIpsSetCustomDnsHandler,
} from '../routes'

export const ipsHandler = new Hono()
  .post(
    '/ips/list',
    postIpsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/info',
    postIpsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/provision',
    postIpsProvisionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/start-warmup',
    postIpsStartWarmupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/cancel-warmup',
    postIpsCancelWarmupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/set-pool',
    postIpsSetPoolHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/delete',
    postIpsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/list-pools',
    postIpsListPoolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/pool-info',
    postIpsPoolInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/create-pool',
    postIpsCreatePoolHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/delete-pool',
    postIpsDeletePoolHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/check-custom-dns',
    postIpsCheckCustomDnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/set-custom-dns',
    postIpsSetCustomDnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
