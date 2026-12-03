import { Hono } from 'hono'
import { postGetGameHighScoresHandler } from '../routes'

export const getGameHighScoresHandler = new Hono().post(
  '/getGameHighScores',
  postGetGameHighScoresHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
