import { Hono } from 'hono'
import {
  getDevelopersHandler,
  getDevelopersDeveloperIdHandler,
  postDevelopersDeveloperIdHandler,
  deleteDevelopersDeveloperIdHandler,
  patchDevelopersDeveloperIdHandler,
} from '../routes'

export const developersHandler = new Hono()
  .get(
    '/developers',
    getDevelopersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/developers/:developerId',
    getDevelopersDeveloperIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/developers/:developerId',
    postDevelopersDeveloperIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/developers/:developerId',
    deleteDevelopersDeveloperIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/developers/:developerId',
    patchDevelopersDeveloperIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
