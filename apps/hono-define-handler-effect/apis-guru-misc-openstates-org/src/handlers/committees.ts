import { Hono } from 'hono'
import { getCommitteesHandler, getCommitteesCommitteeIdHandler } from '../routes'

export const committeesHandler = new Hono()
  .get(
    '/committees',
    getCommitteesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committees/:committee_id',
    getCommitteesCommitteeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
