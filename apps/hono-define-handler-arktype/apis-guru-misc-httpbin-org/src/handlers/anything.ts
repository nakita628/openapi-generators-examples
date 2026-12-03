import { Hono } from 'hono'
import {
  getAnythingHandler,
  putAnythingHandler,
  postAnythingHandler,
  deleteAnythingHandler,
  patchAnythingHandler,
  traceAnythingHandler,
  getAnythingAnythingHandler,
  putAnythingAnythingHandler,
  postAnythingAnythingHandler,
  deleteAnythingAnythingHandler,
  patchAnythingAnythingHandler,
  traceAnythingAnythingHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything',
    getAnythingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything',
    putAnythingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything',
    postAnythingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/anything',
    deleteAnythingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything',
    patchAnythingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'TRACE',
    '/anything',
    traceAnythingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/:anything',
    getAnythingAnythingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/:anything',
    putAnythingAnythingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/:anything',
    postAnythingAnythingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/anything/:anything',
    deleteAnythingAnythingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/:anything',
    patchAnythingAnythingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'TRACE',
    '/anything/:anything',
    traceAnythingAnythingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
