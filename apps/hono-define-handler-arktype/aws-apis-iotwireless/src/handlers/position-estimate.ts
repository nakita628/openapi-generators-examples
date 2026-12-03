import { Hono } from 'hono'
import { postPositionEstimateHandler } from '../routes'

export const positionEstimateHandler = new Hono().post(
  '/position-estimate',
  postPositionEstimateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
