import { Hono } from 'hono'
import {
  getMembershipsIdHandler,
  putMembershipsIdHandler,
  deleteMembershipsIdHandler,
} from '../routes'

export const membershipsHandler = new Hono()
  .get(
    '/memberships/:id',
    getMembershipsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/memberships/:id',
    putMembershipsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/memberships/:id',
    deleteMembershipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
