import { Hono } from 'hono'
import { postUpdateSamplingRuleHandler } from '../routes'

export const updateSamplingRuleHandler = new Hono().post(
  '/UpdateSamplingRule',
  postUpdateSamplingRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
