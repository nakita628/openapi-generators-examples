import { Hono } from 'hono'
import { postDeleteSamplingRuleHandler } from '../routes'

export const deleteSamplingRuleHandler = new Hono().post(
  '/DeleteSamplingRule',
  postDeleteSamplingRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
