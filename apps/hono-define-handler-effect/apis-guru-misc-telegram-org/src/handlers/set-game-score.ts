import { Hono } from 'hono'
import { postSetGameScoreHandler } from '../routes'

export const setGameScoreHandler = new Hono().post(
  '/setGameScore',
  postSetGameScoreHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
