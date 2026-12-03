import { Hono } from 'hono'
import { getMcginleyDynamicHandler } from '../routes'

export const mcginleyDynamicHandler = new Hono().get(
  '/mcginley_dynamic',
  getMcginleyDynamicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
