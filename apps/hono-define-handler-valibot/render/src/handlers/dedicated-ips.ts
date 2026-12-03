import { Hono } from 'hono'
import {
  getDedicatedIpsHandler,
  postDedicatedIpsHandler,
  getDedicatedIpsDedicatedIpIdHandler,
  deleteDedicatedIpsDedicatedIpIdHandler,
  patchDedicatedIpsDedicatedIpIdHandler,
} from '../routes'

export const dedicatedIpsHandler = new Hono()
  .get(
    '/dedicated-ips',
    getDedicatedIpsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dedicated-ips',
    postDedicatedIpsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dedicated-ips/:dedicatedIpId',
    getDedicatedIpsDedicatedIpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dedicated-ips/:dedicatedIpId',
    deleteDedicatedIpsDedicatedIpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dedicated-ips/:dedicatedIpId',
    patchDedicatedIpsDedicatedIpIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
