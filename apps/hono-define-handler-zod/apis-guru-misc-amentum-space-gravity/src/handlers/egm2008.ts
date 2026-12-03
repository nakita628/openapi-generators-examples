import { Hono } from 'hono'
import { getEgm2008GeoidHeightHandler, getEgm2008GravityAnomalyHandler } from '../routes'

export const egm2008Handler = new Hono()
  .get(
    '/egm2008/geoid_height',
    getEgm2008GeoidHeightHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/egm2008/gravity_anomaly',
    getEgm2008GravityAnomalyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
