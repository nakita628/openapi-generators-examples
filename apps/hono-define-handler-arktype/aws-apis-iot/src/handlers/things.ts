import { Hono } from 'hono'
import {
  putThingsThingNamePrincipalsXAmznPrincipalHandler,
  deleteThingsThingNamePrincipalsXAmznPrincipalHandler,
  putThingsThingNameJobsJobIdCancelHandler,
  getThingsThingNameHandler,
  postThingsThingNameHandler,
  deleteThingsThingNameHandler,
  patchThingsThingNameHandler,
  deleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberHandler,
  getThingsThingNameJobsJobIdHandler,
  getThingsThingNameJobsHandler,
  getThingsThingNameThingGroupsHandler,
  getThingsThingNamePrincipalsHandler,
  getThingsHandler,
  postThingsHandler,
} from '../routes'

export const thingsHandler = new Hono()
  .put(
    '/things/:thingName/principals#x-amzn-principal',
    putThingsThingNamePrincipalsXAmznPrincipalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/things/:thingName/principals#x-amzn-principal',
    deleteThingsThingNamePrincipalsXAmznPrincipalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/things/:thingName/jobs/:jobId/cancel',
    putThingsThingNameJobsJobIdCancelHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/things/:thingName',
    getThingsThingNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/things/:thingName',
    postThingsThingNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/things/:thingName',
    deleteThingsThingNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/things/:thingName',
    patchThingsThingNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/things/:thingName/jobs/:jobId/executionNumber/:executionNumber',
    deleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/things/:thingName/jobs/:jobId',
    getThingsThingNameJobsJobIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/things/:thingName/jobs',
    getThingsThingNameJobsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/things/:thingName/thing-groups',
    getThingsThingNameThingGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/things/:thingName/principals',
    getThingsThingNamePrincipalsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/things',
    getThingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/things',
    postThingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
