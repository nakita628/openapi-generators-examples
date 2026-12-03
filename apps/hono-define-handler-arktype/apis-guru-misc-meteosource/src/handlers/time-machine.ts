import { Hono } from 'hono'
import { getTimeMachineHandler } from '../routes'

export const timeMachineHandler = new Hono().get(
  '/time_machine',
  getTimeMachineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
