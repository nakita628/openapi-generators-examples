import { Hono } from 'hono'
import { postUpdateresourceshareHandler } from '../routes'

export const updateresourceshareHandler = new Hono().post(
  '/updateresourceshare',
  postUpdateresourceshareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
