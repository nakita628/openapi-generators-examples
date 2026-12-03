import { Hono } from 'hono'
import { getMasterHandler, postMasterHandler, postMasterDisassociateHandler } from '../routes'

export const masterHandler = new Hono()
  .get(
    '/master',
    getMasterHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/master',
    postMasterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/master/disassociate',
    postMasterDisassociateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
