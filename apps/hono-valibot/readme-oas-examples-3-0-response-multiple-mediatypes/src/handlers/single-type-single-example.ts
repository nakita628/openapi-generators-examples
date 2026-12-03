import { Hono } from 'hono'

export const singleTypeSingleExampleHandler = new Hono().get(
  '/single-type-single-example',
  (c) => { throw new Error('Not implemented') },
)
