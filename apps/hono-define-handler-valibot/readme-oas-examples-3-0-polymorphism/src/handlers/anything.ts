import { Hono } from 'hono'
import {
  postAnythingAllOfObjectHandler,
  postAnythingAnyOfObjectHandler,
  postAnythingAnyOfPrimitiveHandler,
  postAnythingOneOfObjectHandler,
  postAnythingOneOfPrimitiveHandler,
  postAnythingOneOfObjectRefHandler,
  postAnythingNestedOneOfObjectRefHandler,
  postAnythingNestedOneOfRefHandler,
  postAnythingNestedOneOfObjectWithNestedOneOfHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .post(
    '/anything/all-of-object',
    postAnythingAllOfObjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/any-of-object',
    postAnythingAnyOfObjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/any-of-primitive',
    postAnythingAnyOfPrimitiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/one-of-object',
    postAnythingOneOfObjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/one-of-primitive',
    postAnythingOneOfPrimitiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/one-of-object-ref',
    postAnythingOneOfObjectRefHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/nested-one-of-object-ref',
    postAnythingNestedOneOfObjectRefHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/nested-one-of-ref',
    postAnythingNestedOneOfRefHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    postAnythingNestedOneOfObjectWithNestedOneOfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
