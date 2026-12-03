import { Hono } from 'hono'
import {
  getAdministratorHandler,
  postAdministratorHandler,
  postAdministratorDisassociateHandler,
} from '../routes'

export const administratorHandler = new Hono()
  .get(
    '/administrator',
    getAdministratorHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administrator',
    postAdministratorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administrator/disassociate',
    postAdministratorDisassociateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
