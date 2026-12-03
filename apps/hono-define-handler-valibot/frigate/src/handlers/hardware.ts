import { Hono } from 'hono'
import { getHardwareProbeHandler, getHardwareHwaccelHandler } from '../routes'

export const hardwareHandler = new Hono()
  .get(
    '/hardware/probe',
    getHardwareProbeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/hwaccel',
    getHardwareHwaccelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
