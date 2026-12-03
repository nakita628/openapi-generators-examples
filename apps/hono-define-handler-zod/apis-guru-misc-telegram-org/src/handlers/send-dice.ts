import { Hono } from 'hono'
import { postSendDiceHandler } from '../routes'

export const sendDiceHandler = new Hono().post(
  '/sendDice',
  postSendDiceHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
