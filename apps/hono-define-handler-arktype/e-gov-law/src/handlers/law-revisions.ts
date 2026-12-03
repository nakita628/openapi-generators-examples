import { Hono } from 'hono'
import { getLawRevisionsLawIdOrNumHandler } from '../routes'

export const lawRevisionsHandler = new Hono().get(
  '/law_revisions/:law_id_or_num',
  getLawRevisionsLawIdOrNumHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
