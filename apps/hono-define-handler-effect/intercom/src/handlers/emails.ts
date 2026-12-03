import { Hono } from 'hono'
import { getEmailsHandler, getEmailsIdHandler } from '../routes'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    getEmailsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/:id',
    getEmailsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
