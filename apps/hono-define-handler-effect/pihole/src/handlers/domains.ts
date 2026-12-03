import { Hono } from 'hono'
import {
  getDomainsTypeKindDomainHandler,
  putDomainsTypeKindDomainHandler,
  deleteDomainsTypeKindDomainHandler,
  getDomainsTypeKindHandler,
  postDomainsTypeKindHandler,
  getDomainsTypeHandler,
  getDomainsHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    getDomainsTypeKindDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:type/:kind/:domain',
    putDomainsTypeKindDomainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:type/:kind/:domain',
    deleteDomainsTypeKindDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:type/:kind',
    getDomainsTypeKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:type/:kind',
    postDomainsTypeKindHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:type',
    getDomainsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains',
    getDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
