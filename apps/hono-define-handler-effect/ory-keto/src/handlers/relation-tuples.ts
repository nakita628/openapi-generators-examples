import { Hono } from 'hono'
import {
  getRelationTuplesHandler,
  postRelationTuplesBatchCheckHandler,
  getRelationTuplesCheckHandler,
  postRelationTuplesCheckHandler,
  getRelationTuplesCheckOpenapiHandler,
  postRelationTuplesCheckOpenapiHandler,
  getRelationTuplesExpandHandler,
} from '../routes'

export const relationTuplesHandler = new Hono()
  .get(
    '/relation-tuples',
    getRelationTuplesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/relation-tuples/batch/check',
    postRelationTuplesBatchCheckHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/relation-tuples/check',
    getRelationTuplesCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/relation-tuples/check',
    postRelationTuplesCheckHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/relation-tuples/check/openapi',
    getRelationTuplesCheckOpenapiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/relation-tuples/check/openapi',
    postRelationTuplesCheckOpenapiHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/relation-tuples/expand',
    getRelationTuplesExpandHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
