import { Hono } from 'hono'
import { postListSimulationJobsHandler } from '../routes'

export const listSimulationJobsHandler = new Hono().post(
  '/listSimulationJobs',
  postListSimulationJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
