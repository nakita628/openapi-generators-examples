import { Hono } from 'hono'
import {
  getV9ProjectsHandler,
  postV9ProjectsHandler,
  getV9ProjectsIdOrNameHandler,
  deleteV9ProjectsIdOrNameHandler,
  patchV9ProjectsIdOrNameHandler,
  getV9ProjectsIdOrNameDomainsHandler,
  postV9ProjectsIdOrNameDomainsHandler,
  getV9ProjectsIdOrNameDomainsDomainHandler,
  deleteV9ProjectsIdOrNameDomainsDomainHandler,
  patchV9ProjectsIdOrNameDomainsDomainHandler,
  postV9ProjectsIdOrNameDomainsDomainVerifyHandler,
  getV9ProjectsIdOrNameEnvHandler,
  deleteV9ProjectsIdOrNameEnvIdHandler,
  patchV9ProjectsIdOrNameEnvIdHandler,
} from '../routes'

export const v9Handler = new Hono()
  .get(
    '/v9/projects',
    getV9ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v9/projects',
    postV9ProjectsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v9/projects/:idOrName',
    getV9ProjectsIdOrNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v9/projects/:idOrName',
    deleteV9ProjectsIdOrNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v9/projects/:idOrName',
    patchV9ProjectsIdOrNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v9/projects/:idOrName/domains',
    getV9ProjectsIdOrNameDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v9/projects/:idOrName/domains',
    postV9ProjectsIdOrNameDomainsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v9/projects/:idOrName/domains/:domain',
    getV9ProjectsIdOrNameDomainsDomainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    deleteV9ProjectsIdOrNameDomainsDomainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    patchV9ProjectsIdOrNameDomainsDomainHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v9/projects/:idOrName/domains/:domain/verify',
    postV9ProjectsIdOrNameDomainsDomainVerifyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v9/projects/:idOrName/env',
    getV9ProjectsIdOrNameEnvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v9/projects/:idOrName/env/:id',
    deleteV9ProjectsIdOrNameEnvIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    patchV9ProjectsIdOrNameEnvIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
