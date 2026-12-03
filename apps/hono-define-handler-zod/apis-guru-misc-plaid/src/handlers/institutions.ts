import { Hono } from 'hono'
import {
  postInstitutionsGetHandler,
  postInstitutionsGetByIdHandler,
  postInstitutionsSearchHandler,
} from '../routes'

export const institutionsHandler = new Hono()
  .post(
    '/institutions/get',
    postInstitutionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/institutions/get_by_id',
    postInstitutionsGetByIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/institutions/search',
    postInstitutionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
