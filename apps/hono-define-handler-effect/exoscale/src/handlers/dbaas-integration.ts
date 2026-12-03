import { Hono } from 'hono'
import {
  getDbaasIntegrationIdHandler,
  putDbaasIntegrationIdHandler,
  deleteDbaasIntegrationIdHandler,
  postDbaasIntegrationHandler,
} from '../routes'

export const dbaasIntegrationHandler = new Hono()
  .get(
    '/dbaas-integration/:id',
    getDbaasIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-integration/:id',
    putDbaasIntegrationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-integration/:id',
    deleteDbaasIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-integration',
    postDbaasIntegrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
