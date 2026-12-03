import { Hono } from 'hono'
import { postBetslipsHandler } from '../routes'

export const betslipsHandler = new Hono().post(
  '/betslips',
  postBetslipsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
