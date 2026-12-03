import { Hono } from 'hono'
import { putCreateComponentHandler } from '../routes'

export const createComponentHandler = new Hono().put(
  '/CreateComponent',
  putCreateComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
