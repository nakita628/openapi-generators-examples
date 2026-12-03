import { Hono } from 'hono'
import {
  getRadioHandler,
  getRadioCallSignHandler,
  getRadioCallSignBroadcastHandler,
} from '../routes'

export const radioHandler = new Hono()
  .get(
    '/radio',
    getRadioHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radio/:callSign',
    getRadioCallSignHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radio/:callSign/broadcast',
    getRadioCallSignBroadcastHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
