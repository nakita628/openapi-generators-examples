import { Hono } from 'hono'
import { postListSimulationApplicationsHandler } from '../routes'

export const listSimulationApplicationsHandler = new Hono().post(
  '/listSimulationApplications',
  postListSimulationApplicationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
