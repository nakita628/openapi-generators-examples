import { Hono } from 'hono'
import {
  getFieldsHandler,
  getFieldsCollectionHandler,
  postFieldsCollectionHandler,
  getFieldsCollectionIdHandler,
  deleteFieldsCollectionIdHandler,
  patchFieldsCollectionIdHandler,
} from '../routes'

export const fieldsHandler = new Hono()
  .get(
    '/fields',
    getFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fields/:collection',
    getFieldsCollectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fields/:collection',
    postFieldsCollectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fields/:collection/:id',
    getFieldsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fields/:collection/:id',
    deleteFieldsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/fields/:collection/:id',
    patchFieldsCollectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
