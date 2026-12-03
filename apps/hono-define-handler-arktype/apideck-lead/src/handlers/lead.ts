import { Hono } from 'hono'
import {
  getLeadLeadsHandler,
  postLeadLeadsHandler,
  getLeadLeadsIdHandler,
  deleteLeadLeadsIdHandler,
  patchLeadLeadsIdHandler,
} from '../routes'

export const leadHandler = new Hono()
  .get(
    '/lead/leads',
    getLeadLeadsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lead/leads',
    postLeadLeadsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lead/leads/:id',
    getLeadLeadsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lead/leads/:id',
    deleteLeadLeadsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/lead/leads/:id',
    patchLeadLeadsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
