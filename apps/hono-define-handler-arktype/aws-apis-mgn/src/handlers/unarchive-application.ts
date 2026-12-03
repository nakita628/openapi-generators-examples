import { Hono } from 'hono'
import { postUnarchiveApplicationHandler } from '../routes'

export const unarchiveApplicationHandler = new Hono().post(
  '/UnarchiveApplication',
  postUnarchiveApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
