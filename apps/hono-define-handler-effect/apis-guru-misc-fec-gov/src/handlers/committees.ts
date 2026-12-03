import { Hono } from 'hono'
import { getCommitteesIndexHandler } from '../routes'

export const committeesHandler = new Hono().get(
  '/committees/',
  getCommitteesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
