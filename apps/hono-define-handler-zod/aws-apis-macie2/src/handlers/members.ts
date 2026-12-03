import { Hono } from 'hono'
import {
  getMembersHandler,
  postMembersHandler,
  getMembersIdHandler,
  deleteMembersIdHandler,
  postMembersDisassociateIdHandler,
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
  .get(
    '/members/:id',
    getMembersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:id',
    deleteMembersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/disassociate/:id',
    postMembersDisassociateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
