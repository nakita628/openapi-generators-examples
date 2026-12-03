import { Hono } from 'hono'
import { getResultsResultFileIdIndexHandler } from '../routes'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  getResultsResultFileIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
