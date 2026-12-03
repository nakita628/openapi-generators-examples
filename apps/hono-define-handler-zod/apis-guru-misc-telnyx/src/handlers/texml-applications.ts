import { Hono } from 'hono'
import {
  getTexmlApplicationsHandler,
  postTexmlApplicationsHandler,
  getTexmlApplicationsIdHandler,
  deleteTexmlApplicationsIdHandler,
  patchTexmlApplicationsIdHandler,
} from '../routes'

export const texmlApplicationsHandler = new Hono()
  .get(
    '/texml_applications',
    getTexmlApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/texml_applications',
    postTexmlApplicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/texml_applications/:id',
    getTexmlApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/texml_applications/:id',
    deleteTexmlApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/texml_applications/:id',
    patchTexmlApplicationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
