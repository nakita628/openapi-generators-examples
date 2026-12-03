import { Hono } from 'hono'
import { postDisassociateSourceServersHandler } from '../routes'

export const disassociateSourceServersHandler = new Hono().post(
  '/DisassociateSourceServers',
  postDisassociateSourceServersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
