import { Hono } from 'hono'
import {
  getAccountSlugSitesHandler,
  postAccountSlugSitesHandler,
  getAccountSlugMembersHandler,
  postAccountSlugMembersHandler,
  getAccountSlugMembersMemberIdHandler,
  putAccountSlugMembersMemberIdHandler,
  deleteAccountSlugMembersMemberIdHandler,
} from '../routes'

export const accountSlugHandler = new Hono()
  .get(
    '/:account_slug/sites',
    getAccountSlugSitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:account_slug/sites',
    postAccountSlugSitesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:account_slug/members',
    getAccountSlugMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:account_slug/members',
    postAccountSlugMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:account_slug/members/:member_id',
    getAccountSlugMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:account_slug/members/:member_id',
    putAccountSlugMembersMemberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:account_slug/members/:member_id',
    deleteAccountSlugMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
