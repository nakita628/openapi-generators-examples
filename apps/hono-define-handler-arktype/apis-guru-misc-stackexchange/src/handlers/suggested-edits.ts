import { Hono } from 'hono'
import { getSuggestedEditsHandler, getSuggestedEditsIdsHandler } from '../routes'

export const suggestedEditsHandler = new Hono()
  .get(
    '/suggested-edits',
    getSuggestedEditsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suggested-edits/:ids',
    getSuggestedEditsIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
