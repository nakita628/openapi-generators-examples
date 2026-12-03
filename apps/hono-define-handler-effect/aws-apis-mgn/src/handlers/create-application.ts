import { Hono } from 'hono'
import { postCreateApplicationHandler } from '../routes'

export const createApplicationHandler = new Hono().post(
  '/CreateApplication',
  postCreateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
