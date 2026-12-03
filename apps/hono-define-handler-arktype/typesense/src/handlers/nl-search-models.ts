import { Hono } from 'hono'
import {
  getNlSearchModelsHandler,
  postNlSearchModelsHandler,
  getNlSearchModelsModelIdHandler,
  putNlSearchModelsModelIdHandler,
  deleteNlSearchModelsModelIdHandler,
} from '../routes'

export const nlSearchModelsHandler = new Hono()
  .get(
    '/nl_search_models',
    getNlSearchModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nl_search_models',
    postNlSearchModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nl_search_models/:modelId',
    getNlSearchModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/nl_search_models/:modelId',
    putNlSearchModelsModelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/nl_search_models/:modelId',
    deleteNlSearchModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
