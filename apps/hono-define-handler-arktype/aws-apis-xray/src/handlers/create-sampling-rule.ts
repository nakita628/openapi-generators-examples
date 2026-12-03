import { Hono } from 'hono'
import { postCreateSamplingRuleHandler } from '../routes'

export const createSamplingRuleHandler = new Hono().post(
  '/CreateSamplingRule',
  postCreateSamplingRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
