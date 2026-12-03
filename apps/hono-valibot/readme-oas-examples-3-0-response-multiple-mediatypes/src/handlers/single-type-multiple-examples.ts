import { Hono } from 'hono'

export const singleTypeMultipleExamplesHandler = new Hono().get(
  '/single-type-multiple-examples',
  (c) => { throw new Error('Not implemented') },
)
