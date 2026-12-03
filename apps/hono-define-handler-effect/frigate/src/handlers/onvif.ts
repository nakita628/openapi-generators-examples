import { Hono } from 'hono'
import { getOnvifProbeHandler } from '../routes'

export const onvifHandler = new Hono().get(
  '/onvif/probe',
  getOnvifProbeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
