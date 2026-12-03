import { Hono } from 'hono'
import {
  getIpsHandler,
  postIpsHandler,
  getIpsAssignedHandler,
  getIpsPoolsHandler,
  postIpsPoolsHandler,
  getIpsPoolsPoolNameHandler,
  putIpsPoolsPoolNameHandler,
  deleteIpsPoolsPoolNameHandler,
  postIpsPoolsPoolNameIpsHandler,
  deleteIpsPoolsPoolNameIpsIpHandler,
  getIpsRemainingHandler,
  getIpsWarmupHandler,
  postIpsWarmupHandler,
  getIpsWarmupIpAddressHandler,
  deleteIpsWarmupIpAddressHandler,
  getIpsIpAddressHandler,
} from '../routes'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    getIpsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips',
    postIpsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/assigned',
    getIpsAssignedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/pools',
    getIpsPoolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/pools',
    postIpsPoolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/pools/:pool_name',
    getIpsPoolsPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ips/pools/:pool_name',
    putIpsPoolsPoolNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ips/pools/:pool_name',
    deleteIpsPoolsPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/pools/:pool_name/ips',
    postIpsPoolsPoolNameIpsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ips/pools/:pool_name/ips/:ip',
    deleteIpsPoolsPoolNameIpsIpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/remaining',
    getIpsRemainingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/warmup',
    getIpsWarmupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips/warmup',
    postIpsWarmupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/warmup/:ip_address',
    getIpsWarmupIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ips/warmup/:ip_address',
    deleteIpsWarmupIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/:ip_address',
    getIpsIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
