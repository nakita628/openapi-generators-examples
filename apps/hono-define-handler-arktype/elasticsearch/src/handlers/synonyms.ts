import { Hono } from 'hono'
import {
  getSynonymsIdHandler,
  putSynonymsIdHandler,
  deleteSynonymsIdHandler,
  getSynonymsSetIdRuleIdHandler,
  putSynonymsSetIdRuleIdHandler,
  deleteSynonymsSetIdRuleIdHandler,
  getSynonymsHandler,
} from '../routes'

export const synonymsHandler = new Hono()
  .get(
    '/_synonyms/:id',
    getSynonymsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_synonyms/:id',
    putSynonymsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_synonyms/:id',
    deleteSynonymsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_synonyms/:set_id/:rule_id',
    getSynonymsSetIdRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_synonyms/:set_id/:rule_id',
    putSynonymsSetIdRuleIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_synonyms/:set_id/:rule_id',
    deleteSynonymsSetIdRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_synonyms',
    getSynonymsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
