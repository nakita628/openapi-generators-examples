import { Hono } from 'hono'
import { postGetSamplingRulesHandler } from '../routes'

export const getSamplingRulesHandler = new Hono().post(
  '/GetSamplingRules',
  postGetSamplingRulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
