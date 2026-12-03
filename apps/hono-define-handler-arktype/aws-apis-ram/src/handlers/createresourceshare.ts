import { Hono } from 'hono'
import { postCreateresourceshareHandler } from '../routes'

export const createresourceshareHandler = new Hono().post(
  '/createresourceshare',
  postCreateresourceshareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
