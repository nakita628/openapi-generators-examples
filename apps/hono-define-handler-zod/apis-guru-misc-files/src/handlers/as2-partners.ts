import { Hono } from 'hono'
import {
  getAs2PartnersHandler,
  postAs2PartnersHandler,
  getAs2PartnersIdHandler,
  deleteAs2PartnersIdHandler,
  patchAs2PartnersIdHandler,
} from '../routes'

export const as2PartnersHandler = new Hono()
  .get(
    '/as2_partners',
    getAs2PartnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/as2_partners',
    postAs2PartnersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/as2_partners/:id',
    getAs2PartnersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/as2_partners/:id',
    deleteAs2PartnersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/as2_partners/:id',
    patchAs2PartnersIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
