import { Hono } from 'hono'
import {
  getScenariosItemTimingsHandler,
  getScenariosLaneRolesHandler,
  getScenariosMiscHandler,
} from '../routes'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/itemTimings',
    getScenariosItemTimingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scenarios/laneRoles',
    getScenariosLaneRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scenarios/misc',
    getScenariosMiscHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
