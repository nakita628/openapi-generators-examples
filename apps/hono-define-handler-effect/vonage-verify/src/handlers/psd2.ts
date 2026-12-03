import { Hono } from 'hono'
import { postPsd2FormatHandler } from '../routes'

export const psd2Handler = new Hono().post(
  '/psd2/:format',
  postPsd2FormatHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
)
