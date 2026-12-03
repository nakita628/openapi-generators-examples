import { Hono } from 'hono'
import { postMorphableTargetsHandler } from '../routes'

export const morphableTargetsHandler = new Hono().post(
  '/morphable_targets',
  postMorphableTargetsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
