import { Hono } from 'hono'
import { postGetresourceshareinvitationsHandler } from '../routes'

export const getresourceshareinvitationsHandler = new Hono().post(
  '/getresourceshareinvitations',
  postGetresourceshareinvitationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
