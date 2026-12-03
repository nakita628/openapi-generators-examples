import { Hono } from 'hono'
import { getSingleTypeMultipleExamplesHandler } from '../routes'

export const singleTypeMultipleExamplesHandler = new Hono().get(
  '/single-type-multiple-examples',
  getSingleTypeMultipleExamplesHandler(async (c) => { throw new Error('Not implemented') }),
)
