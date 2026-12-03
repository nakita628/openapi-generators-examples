import { Hono } from 'hono'
import { putVmPauseHandler } from '../routes'

export const vmPauseHandler = new Hono().put(
  '/vm.pause',
  putVmPauseHandler(async (c) => { throw new Error('Not implemented') }),
)
