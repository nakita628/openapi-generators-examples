import { Hono } from 'hono'
import { getTermsRelatedHandler, getTermsSuggestedHandler } from '../routes'

export const termsHandler = new Hono()
  .get(
    '/terms/related',
    getTermsRelatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/terms/suggested',
    getTermsSuggestedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
