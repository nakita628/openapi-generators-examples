import { Hono } from 'hono'
import {
  putAnythingStringsHandler,
  postAnythingStringsHandler,
  postAnythingStringsTopLevelPayloadsHandler,
  patchAnythingStringsTopLevelPayloadsHandler,
  putAnythingNumbersHandler,
  postAnythingNumbersHandler,
  patchAnythingNumbersHandler,
  postAnythingBooleansHandler,
  patchAnythingBooleansHandler,
  postAnythingArraysHandler,
  postAnythingArraysTopLevelPayloadsHandler,
  patchAnythingArraysTopLevelPayloadsHandler,
  postAnythingObjectsHandler,
  postAnythingNullHandler,
  postAnythingMixedHandler,
  postAnythingCircularHandler,
  patchAnythingCircularHandler,
  postAnythingRawBodyTopLevelPayloadsHandler,
  patchAnythingRawBodyTopLevelPayloadsHandler,
  postAnythingQuirksHandler,
  putAnythingQuirksPolymorphismHandler,
  postAnythingQuirksPolymorphismHandler,
  patchAnythingQuirksPolymorphismHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .put(
    '/anything/strings',
    putAnythingStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/strings',
    postAnythingStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/strings/top-level-payloads',
    postAnythingStringsTopLevelPayloadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/strings/top-level-payloads',
    patchAnythingStringsTopLevelPayloadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/numbers',
    putAnythingNumbersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/numbers',
    postAnythingNumbersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/numbers',
    patchAnythingNumbersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/booleans',
    postAnythingBooleansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/booleans',
    patchAnythingBooleansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/arrays',
    postAnythingArraysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/arrays/top-level-payloads',
    postAnythingArraysTopLevelPayloadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/arrays/top-level-payloads',
    patchAnythingArraysTopLevelPayloadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/objects',
    postAnythingObjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/null',
    postAnythingNullHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/mixed',
    postAnythingMixedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/circular',
    postAnythingCircularHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/circular',
    patchAnythingCircularHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/raw_body/top-level-payloads',
    postAnythingRawBodyTopLevelPayloadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/raw_body/top-level-payloads',
    patchAnythingRawBodyTopLevelPayloadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/quirks',
    postAnythingQuirksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/quirks/polymorphism',
    putAnythingQuirksPolymorphismHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/quirks/polymorphism',
    postAnythingQuirksPolymorphismHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/quirks/polymorphism',
    patchAnythingQuirksPolymorphismHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
