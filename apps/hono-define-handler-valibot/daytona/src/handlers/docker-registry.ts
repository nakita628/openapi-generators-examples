import { Hono } from 'hono'
import {
  getDockerRegistryHandler,
  postDockerRegistryHandler,
  getDockerRegistryRegistryPushAccessHandler,
  getDockerRegistryIdHandler,
  deleteDockerRegistryIdHandler,
  patchDockerRegistryIdHandler,
} from '../routes'

export const dockerRegistryHandler = new Hono()
  .get(
    '/docker-registry',
    getDockerRegistryHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/docker-registry',
    postDockerRegistryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docker-registry/registry-push-access',
    getDockerRegistryRegistryPushAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docker-registry/:id',
    getDockerRegistryIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/docker-registry/:id',
    deleteDockerRegistryIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/docker-registry/:id',
    patchDockerRegistryIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
