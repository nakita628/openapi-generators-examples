import { Hono } from 'hono'
import {
  getHumanLoopsHumanLoopNameHandler,
  deleteHumanLoopsHumanLoopNameHandler,
  postHumanLoopsHandler,
  postHumanLoopsStopHandler,
} from '../routes'

export const humanLoopsHandler = new Hono()
  .get(
    '/human-loops/:HumanLoopName',
    getHumanLoopsHumanLoopNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/human-loops/:HumanLoopName',
    deleteHumanLoopsHumanLoopNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/human-loops',
    postHumanLoopsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/human-loops/stop',
    postHumanLoopsStopHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
