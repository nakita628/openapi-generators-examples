import { Hono } from 'hono'
import {
  getDomainsHandler,
  postDomainsHandler,
  getDomainsCountHandler,
  getDomainsIdHandler,
  postDomainsIdHandler,
  deleteDomainsIdHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    getDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains',
    postDomainsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/count',
    getDomainsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:id',
    getDomainsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:id',
    postDomainsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:id',
    deleteDomainsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
