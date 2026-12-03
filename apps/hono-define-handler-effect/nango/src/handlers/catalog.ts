import { Hono } from 'hono'
import {
  getCatalogProvidersHandler,
  getCatalogProvidersProviderHandler,
  getCatalogProvidersProviderFunctionsHandler,
  getCatalogProvidersProviderFunctionsNameHandler,
} from '../routes'

export const catalogHandler = new Hono()
  .get(
    '/catalog/providers',
    getCatalogProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalog/providers/:provider',
    getCatalogProvidersProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalog/providers/:provider/functions',
    getCatalogProvidersProviderFunctionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalog/providers/:provider/functions/:name',
    getCatalogProvidersProviderFunctionsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
