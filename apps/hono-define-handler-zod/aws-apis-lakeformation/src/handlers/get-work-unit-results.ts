import { Hono } from 'hono'
import { postGetWorkUnitResultsHandler } from '../routes'

export const getWorkUnitResultsHandler = new Hono().post(
  '/GetWorkUnitResults',
  postGetWorkUnitResultsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
