import { Hono } from 'hono'
import { getRulesRuleIdHandler } from '../routes'

export const rulesHandler = new Hono().get(
  '/rules/:rule-id',
  getRulesRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
