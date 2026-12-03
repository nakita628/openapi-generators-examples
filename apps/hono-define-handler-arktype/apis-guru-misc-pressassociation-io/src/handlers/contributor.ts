import { Hono } from 'hono'
import { getContributorHandler, getContributorContributorIdHandler } from '../routes'

export const contributorHandler = new Hono()
  .get(
    '/contributor',
    getContributorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contributor/:contributorId',
    getContributorContributorIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
