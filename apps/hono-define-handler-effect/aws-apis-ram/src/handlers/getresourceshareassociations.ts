import { Hono } from 'hono'
import { postGetresourceshareassociationsHandler } from '../routes'

export const getresourceshareassociationsHandler = new Hono().post(
  '/getresourceshareassociations',
  postGetresourceshareassociationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
