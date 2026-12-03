import { Hono } from 'hono'
import { postAdministratorDisassociateHandler, getAdministratorHandler } from '../routes'

export const administratorHandler = new Hono()
  .post(
    '/administrator/disassociate',
    postAdministratorDisassociateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/administrator',
    getAdministratorHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
