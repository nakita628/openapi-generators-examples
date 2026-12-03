import { Hono } from 'hono'
import { getIpHandler, getIpIpv4Handler, getIpIpv4TxtHandler } from '../routes'

export const ipHandler = new Hono()
  .get(
    '/ip',
    getIpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ip/:ipv4',
    getIpIpv4Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ip/:ipv4.txt',
    getIpIpv4TxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
