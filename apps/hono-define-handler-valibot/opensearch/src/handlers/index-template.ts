import { Hono } from 'hono'
import {
  getIndexTemplateHandler,
  postIndexTemplateSimulateHandler,
  postIndexTemplateSimulateIndexNameHandler,
  postIndexTemplateSimulateNameHandler,
  getIndexTemplateNameHandler,
  putIndexTemplateNameHandler,
  postIndexTemplateNameHandler,
  deleteIndexTemplateNameHandler,
  headIndexTemplateNameHandler,
} from '../routes'

export const indexTemplateHandler = new Hono()
  .get(
    '/_index_template',
    getIndexTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_index_template/_simulate',
    postIndexTemplateSimulateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_index_template/_simulate_index/:name',
    postIndexTemplateSimulateIndexNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_index_template/_simulate/:name',
    postIndexTemplateSimulateNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_index_template/:name',
    getIndexTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_index_template/:name',
    putIndexTemplateNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_index_template/:name',
    postIndexTemplateNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_index_template/:name',
    deleteIndexTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/_index_template/:name',
    headIndexTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
