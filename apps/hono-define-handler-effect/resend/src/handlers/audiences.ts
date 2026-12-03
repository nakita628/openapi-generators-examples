import { Hono } from 'hono'
import {
  getAudiencesHandler,
  postAudiencesHandler,
  getAudiencesIdHandler,
  deleteAudiencesIdHandler,
} from '../routes'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    getAudiencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audiences',
    postAudiencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audiences/:id',
    getAudiencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/audiences/:id',
    deleteAudiencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
