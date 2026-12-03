import { Hono } from 'hono'
import { getMembersHandler } from '../routes'

export const membersHandler = new Hono().get(
  '/members',
  getMembersHandler(async (c) => { throw new Error('Not implemented') }),
)
