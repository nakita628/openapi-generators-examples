import { Hono } from 'hono'
import { postUserEqSetEqualizerHandler } from '../routes'

export const userEqHandler = new Hono().post(
  '/user_eq/set_equalizer',
  postUserEqSetEqualizerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
