import { Hono } from 'hono'
import { getActionSetRulePrioritiesHandler, postActionSetRulePrioritiesHandler } from '../routes'

export const actionSetRulePrioritiesHandler = new Hono()
  .get(
    '/#Action=SetRulePriorities',
    getActionSetRulePrioritiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetRulePriorities',
    postActionSetRulePrioritiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
