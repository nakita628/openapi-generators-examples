import { Hono } from 'hono'
import { postCreatePathwayHandler } from '../routes'

export const createPathwayHandler = new Hono().post(
  '/createPathway',
  postCreatePathwayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
