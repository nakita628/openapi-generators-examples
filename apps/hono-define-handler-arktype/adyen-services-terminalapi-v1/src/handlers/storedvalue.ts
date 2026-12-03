import { Hono } from 'hono'
import { postStoredvalueHandler } from '../routes'

export const storedvalueHandler = new Hono().post(
  '/storedvalue',
  postStoredvalueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
