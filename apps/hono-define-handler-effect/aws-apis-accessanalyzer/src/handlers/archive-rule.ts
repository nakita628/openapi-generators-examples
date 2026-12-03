import { Hono } from 'hono'
import { putArchiveRuleHandler } from '../routes'

export const archiveRuleHandler = new Hono().put(
  '/archive-rule',
  putArchiveRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
