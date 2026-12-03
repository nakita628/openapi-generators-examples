import { Hono } from 'hono'
import {
  postAnythingAndHandler,
  postAnythingOrHandler,
  postAnythingAndOrHandler,
  postAnythingManyAndOrHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .post(
    '/anything/and',
    postAnythingAndHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/or',
    postAnythingOrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/and-or',
    postAnythingAndOrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/many-and-or',
    postAnythingManyAndOrHandler(async (c) => { throw new Error('Not implemented') }),
  )
