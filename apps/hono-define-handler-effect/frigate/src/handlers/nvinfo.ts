import { Hono } from 'hono'
import { getNvinfoHandler } from '../routes'

export const nvinfoHandler = new Hono().get(
  '/nvinfo',
  getNvinfoHandler(async (c) => { throw new Error('Not implemented') }),
)
