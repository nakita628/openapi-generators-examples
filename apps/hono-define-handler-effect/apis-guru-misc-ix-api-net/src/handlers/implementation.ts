import { Hono } from 'hono'
import { getImplementationHandler } from '../routes'

export const implementationHandler = new Hono().get(
  '/implementation',
  getImplementationHandler(async (c) => { throw new Error('Not implemented') }),
)
