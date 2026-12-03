import { Hono } from 'hono'
import {
  getElasticIpHandler,
  postElasticIpHandler,
  deleteElasticIpIdFieldHandler,
  putElasticIpIdDetachHandler,
  putElasticIpIdAttachHandler,
  getElasticIpIdHandler,
  putElasticIpIdHandler,
  deleteElasticIpIdHandler,
} from '../routes'

export const elasticIpHandler = new Hono()
  .get(
    '/elastic-ip',
    getElasticIpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/elastic-ip',
    postElasticIpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/elastic-ip/:id/:field',
    deleteElasticIpIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/elastic-ip/:id:detach',
    putElasticIpIdDetachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/elastic-ip/:id:attach',
    putElasticIpIdAttachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/elastic-ip/:id',
    getElasticIpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/elastic-ip/:id',
    putElasticIpIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/elastic-ip/:id',
    deleteElasticIpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
