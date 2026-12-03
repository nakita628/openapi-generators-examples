import { Hono } from 'hono'
import { postAssociateSourceServersHandler } from '../routes'

export const associateSourceServersHandler = new Hono().post(
  '/AssociateSourceServers',
  postAssociateSourceServersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
