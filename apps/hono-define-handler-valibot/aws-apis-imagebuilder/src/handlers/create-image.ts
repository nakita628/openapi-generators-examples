import { Hono } from 'hono'
import { putCreateImageHandler } from '../routes'

export const createImageHandler = new Hono().put(
  '/CreateImage',
  putCreateImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
