import { Hono } from 'hono'
import {
  getAnythingHeadersHandler,
  getAnythingHeadersSimpleHandler,
  postAnythingHeadersSimpleHandler,
  getAnythingPathPrimitiveArrayObjectHandler,
  getAnythingPathMatrixPrimitiveArrayObjectHandler,
  postAnythingPathMatrixPrimitiveArrayObjectHandler,
  getAnythingPathLabelPrimitiveArrayObjectHandler,
  postAnythingPathLabelPrimitiveArrayObjectHandler,
  getAnythingPathSimplePrimitiveArrayObjectHandler,
  postAnythingPathSimplePrimitiveArrayObjectHandler,
  getAnythingQueryHandler,
  getAnythingQueryFormHandler,
  postAnythingQueryFormHandler,
  getAnythingQuerySpaceDelimitedHandler,
  getAnythingQueryPipeDelimitedHandler,
  getAnythingQueryDeepObjectHandler,
  postAnythingFormDataHandler,
  putAnythingFormDataFormHandler,
  postAnythingFormDataFormHandler,
  postAnythingFormDataSpaceDelimitedHandler,
  postAnythingFormDataPipeDelimitedHandler,
  postAnythingFormDataDeepObjectHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything/headers',
    getAnythingHeadersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/headers/simple',
    getAnythingHeadersSimpleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/headers/simple',
    postAnythingHeadersSimpleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/path/:primitive/:array/:object',
    getAnythingPathPrimitiveArrayObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/path/matrix/:primitive/:array/:object',
    getAnythingPathMatrixPrimitiveArrayObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/path/matrix/:primitive/:array/:object',
    postAnythingPathMatrixPrimitiveArrayObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/path/label/:primitive/:array/:object',
    getAnythingPathLabelPrimitiveArrayObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/path/label/:primitive/:array/:object',
    postAnythingPathLabelPrimitiveArrayObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/path/simple/:primitive/:array/:object',
    getAnythingPathSimplePrimitiveArrayObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/path/simple/:primitive/:array/:object',
    postAnythingPathSimplePrimitiveArrayObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/query',
    getAnythingQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/query/form',
    getAnythingQueryFormHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/query/form',
    postAnythingQueryFormHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/query/spaceDelimited',
    getAnythingQuerySpaceDelimitedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/query/pipeDelimited',
    getAnythingQueryPipeDelimitedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/query/deepObject',
    getAnythingQueryDeepObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/form-data',
    postAnythingFormDataHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/form-data/form',
    putAnythingFormDataFormHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/form-data/form',
    postAnythingFormDataFormHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/form-data/spaceDelimited',
    postAnythingFormDataSpaceDelimitedHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/form-data/pipeDelimited',
    postAnythingFormDataPipeDelimitedHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/form-data/deepObject',
    postAnythingFormDataDeepObjectHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
