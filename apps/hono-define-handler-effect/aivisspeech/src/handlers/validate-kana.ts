import { Hono } from 'hono'
import { postValidateKanaHandler } from '../routes'

export const validateKanaHandler = new Hono().post(
  '/validate_kana',
  postValidateKanaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
