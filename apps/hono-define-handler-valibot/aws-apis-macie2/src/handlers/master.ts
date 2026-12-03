import { Hono } from 'hono'
import { postMasterDisassociateHandler, getMasterHandler } from '../routes'

export const masterHandler = new Hono()
  .post(
    '/master/disassociate',
    postMasterDisassociateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/master',
    getMasterHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
