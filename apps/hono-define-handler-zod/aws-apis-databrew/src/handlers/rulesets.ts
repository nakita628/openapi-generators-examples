import { Hono } from 'hono'
import {
  getRulesetsHandler,
  postRulesetsHandler,
  getRulesetsNameHandler,
  putRulesetsNameHandler,
  deleteRulesetsNameHandler,
} from '../routes'

export const rulesetsHandler = new Hono()
  .get(
    '/rulesets',
    getRulesetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rulesets',
    postRulesetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rulesets/:name',
    getRulesetsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rulesets/:name',
    putRulesetsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rulesets/:name',
    deleteRulesetsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
