import { Hono } from 'hono'
import {
  getSearchEntityAutocompleteTermHandler,
  getSearchEntityHpoPlTermHandler,
  getSearchEntityTermHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/entity/autocomplete/:term',
    getSearchEntityAutocompleteTermHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/entity/hpo-pl/:term',
    getSearchEntityHpoPlTermHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/entity/:term',
    getSearchEntityTermHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
