import { Hono } from 'hono'
import { getInstitutionsInstitutionStringIdArticlesFilterByHandler } from '../routes'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  getInstitutionsInstitutionStringIdArticlesFilterByHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
