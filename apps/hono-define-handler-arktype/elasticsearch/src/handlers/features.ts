import { Hono } from 'hono'
import { getFeaturesHandler, postFeaturesResetHandler } from '../routes'

export const featuresHandler = new Hono()
  .get(
    '/_features',
    getFeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_features/_reset',
    postFeaturesResetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
