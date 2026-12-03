import { Hono } from 'hono'
import {
  getIpaliasesHandler,
  postIpaliasesHandler,
  putIpaliasesAliasIdHandler,
  deleteIpaliasesAliasIdHandler,
} from '../routes'

export const ipaliasesHandler = new Hono()
  .get(
    '/ipaliases',
    getIpaliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipaliases',
    postIpaliasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipaliases/:aliasId',
    putIpaliasesAliasIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipaliases/:aliasId',
    deleteIpaliasesAliasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
