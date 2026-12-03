import { Hono } from 'hono'
import { getSpecsCarAutoCompleteHandler, getSpecsCarTermsHandler } from '../routes'

export const specsHandler = new Hono()
  .get(
    '/specs/car/auto-complete',
    getSpecsCarAutoCompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/specs/car/terms',
    getSpecsCarTermsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
