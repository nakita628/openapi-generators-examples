import { Hono } from 'hono'
import { deleteAdminAdminAccountIdHandler } from '../routes'

export const adminAdminAccountIdHandler = new Hono().delete(
  '/admin#adminAccountId',
  deleteAdminAdminAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
