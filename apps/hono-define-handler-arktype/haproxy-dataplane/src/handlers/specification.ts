import { Hono } from 'hono'
import { getSpecificationHandler } from '../routes'

export const specificationHandler = new Hono().get(
  '/specification',
  getSpecificationHandler(async (c) => { throw new Error('Not implemented') }),
)
