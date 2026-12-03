import { Hono } from 'hono'
import { postSamplingTargetsHandler } from '../routes'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
  postSamplingTargetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
