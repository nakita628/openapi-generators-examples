import { Hono } from 'hono'
import { patchNestedOneOfObjectWithNestedOneOfHandler } from '../routes'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  patchNestedOneOfObjectWithNestedOneOfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
