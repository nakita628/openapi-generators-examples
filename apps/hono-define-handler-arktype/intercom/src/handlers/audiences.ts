import { Hono } from 'hono'
import {
  getAudiencesHandler,
  postAudiencesHandler,
  getAudiencesIdHandler,
  putAudiencesIdHandler,
  deleteAudiencesIdHandler,
} from '../routes'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    getAudiencesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audiences',
    postAudiencesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audiences/:id',
    getAudiencesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/audiences/:id',
    putAudiencesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/audiences/:id',
    deleteAudiencesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
