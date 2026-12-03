import { Hono } from 'hono'
import {
  getMembersHandler,
  postMembersHandler,
  postMembersDeleteHandler,
  postMembersDisassociateHandler,
  postMembersGetHandler,
  postMembersInviteHandler,
} from '../routes'

export const membersHandler = new Hono()
  .get(
    '/members',
    getMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members',
    postMembersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/delete',
    postMembersDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/disassociate',
    postMembersDisassociateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/get',
    postMembersGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/invite',
    postMembersInviteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
