import { Hono } from 'hono'
import { postDetectMetricSetConfigHandler } from '../routes'

export const detectMetricSetConfigHandler = new Hono().post(
  '/DetectMetricSetConfig',
  postDetectMetricSetConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
