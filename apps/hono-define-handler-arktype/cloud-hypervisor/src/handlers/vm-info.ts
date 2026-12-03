import { Hono } from 'hono'
import { getVmInfoHandler } from '../routes'

export const vmInfoHandler = new Hono().get(
  '/vm.info',
  getVmInfoHandler(async (c) => { throw new Error('Not implemented') }),
)
