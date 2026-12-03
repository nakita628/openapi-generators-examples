import { Hono } from 'hono'
import { getPairSimJaccardId1Id2Handler } from '../routes'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  getPairSimJaccardId1Id2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
