import { Hono } from 'hono'
import { getToolClassesHandler } from '../routes'

export const toolClassesHandler = new Hono().get(
  '/toolClasses',
  getToolClassesHandler(async (c) => { throw new Error('Not implemented') }),
)
