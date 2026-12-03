import { Hono } from 'hono'
import { getActionBuildSuggestersHandler, postActionBuildSuggestersHandler } from '../routes'

export const actionBuildSuggestersHandler = new Hono()
  .get(
    '/#Action=BuildSuggesters',
    getActionBuildSuggestersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BuildSuggesters',
    postActionBuildSuggestersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
