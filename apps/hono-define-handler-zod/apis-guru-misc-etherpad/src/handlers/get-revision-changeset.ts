import { Hono } from 'hono'
import { getGetRevisionChangesetHandler, postGetRevisionChangesetHandler } from '../routes'

export const getRevisionChangesetHandler = new Hono()
  .get(
    '/getRevisionChangeset',
    getGetRevisionChangesetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getRevisionChangeset',
    postGetRevisionChangesetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
