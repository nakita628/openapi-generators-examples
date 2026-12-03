import { Hono } from 'hono'
import { getSingleTypeSingleExampleHandler } from '../routes'

export const singleTypeSingleExampleHandler = new Hono().get(
  '/single-type-single-example',
  getSingleTypeSingleExampleHandler(async (c) => { throw new Error('Not implemented') }),
)
