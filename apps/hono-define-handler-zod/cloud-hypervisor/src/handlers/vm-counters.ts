import { Hono } from 'hono'
import { getVmCountersHandler } from '../routes'

export const vmCountersHandler = new Hono().get(
  '/vm.counters',
  getVmCountersHandler(async (c) => { throw new Error('Not implemented') }),
)
