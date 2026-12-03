import { Hono } from 'hono'
import {
  getFormFieldSetsHandler,
  postFormFieldSetsHandler,
  getFormFieldSetsIdHandler,
  deleteFormFieldSetsIdHandler,
  patchFormFieldSetsIdHandler,
} from '../routes'

export const formFieldSetsHandler = new Hono()
  .get(
    '/form_field_sets',
    getFormFieldSetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/form_field_sets',
    postFormFieldSetsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/form_field_sets/:id',
    getFormFieldSetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/form_field_sets/:id',
    deleteFormFieldSetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/form_field_sets/:id',
    patchFormFieldSetsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
