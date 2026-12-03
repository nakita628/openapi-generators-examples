import { Hono } from 'hono'
import { postUpdateApplicationHandler } from '../routes'

export const updateApplicationHandler = new Hono().post(
  '/UpdateApplication',
  postUpdateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
