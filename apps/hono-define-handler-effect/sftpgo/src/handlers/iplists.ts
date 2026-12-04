import { Hono } from 'hono'
import {
  getIplistsTypeHandler,
  postIplistsTypeHandler,
  getIplistsTypeIpornetHandler,
  putIplistsTypeIpornetHandler,
  deleteIplistsTypeIpornetHandler,
} from '../routes'

export const iplistsHandler = new Hono()
  .get(
    '/iplists/:type',
    getIplistsTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/iplists/:type',
    postIplistsTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/iplists/:type/:ipornet',
    getIplistsTypeIpornetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/iplists/:type/:ipornet',
    putIplistsTypeIpornetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/iplists/:type/:ipornet',
    deleteIplistsTypeIpornetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
