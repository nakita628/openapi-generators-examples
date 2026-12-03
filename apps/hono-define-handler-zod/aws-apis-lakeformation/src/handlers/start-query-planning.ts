import { Hono } from 'hono'
import { postStartQueryPlanningHandler } from '../routes'

export const startQueryPlanningHandler = new Hono().post(
  '/StartQueryPlanning',
  postStartQueryPlanningHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
