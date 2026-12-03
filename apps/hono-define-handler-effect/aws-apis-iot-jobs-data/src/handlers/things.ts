import { Hono } from 'hono'
import {
  getThingsThingNameJobsJobIdHandler,
  postThingsThingNameJobsJobIdHandler,
  getThingsThingNameJobsHandler,
  putThingsThingNameJobsNextHandler,
} from '../routes'

export const thingsHandler = new Hono()
  .get(
    '/things/:thingName/jobs/:jobId',
    getThingsThingNameJobsJobIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/things/:thingName/jobs/:jobId',
    postThingsThingNameJobsJobIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/things/:thingName/jobs',
    getThingsThingNameJobsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/things/:thingName/jobs/$next',
    putThingsThingNameJobsNextHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
