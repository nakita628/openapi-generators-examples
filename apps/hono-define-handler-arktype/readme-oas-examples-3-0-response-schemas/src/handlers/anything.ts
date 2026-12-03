import { Hono } from 'hono'
import {
  getAnythingArrayOfPrimitivesHandler,
  getAnythingObjectHandler,
  getAnythingMarkdownHandler,
  getAnythingArrayOfObjectsHandler,
  getAnythingPolymorphismHandler,
  getAnythingRecursiveHandler,
  getAnythingReturnsAsJsonButIsActuallyStringHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything/array-of-primitives',
    getAnythingArrayOfPrimitivesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/object',
    getAnythingObjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/markdown',
    getAnythingMarkdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/array-of-objects',
    getAnythingArrayOfObjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/polymorphism',
    getAnythingPolymorphismHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/recursive',
    getAnythingRecursiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/returns-as-json-but-is-actually-string',
    getAnythingReturnsAsJsonButIsActuallyStringHandler(async (c) => { throw new Error('Not implemented') }),
  )
