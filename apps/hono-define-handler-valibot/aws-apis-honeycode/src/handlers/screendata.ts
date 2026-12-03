import { Hono } from 'hono'
import { postScreendataHandler } from '../routes'

export const screendataHandler = new Hono().post(
  '/screendata',
  postScreendataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
