import { Hono } from 'hono'
import {
  getAnalyzerHandler,
  putAnalyzerHandler,
  getAnalyzerAnalyzerNameArchiveRuleHandler,
  putAnalyzerAnalyzerNameArchiveRuleHandler,
  getAnalyzerAnalyzerNameHandler,
  deleteAnalyzerAnalyzerNameHandler,
  getAnalyzerAnalyzerNameArchiveRuleRuleNameHandler,
  putAnalyzerAnalyzerNameArchiveRuleRuleNameHandler,
  deleteAnalyzerAnalyzerNameArchiveRuleRuleNameHandler,
} from '../routes'

export const analyzerHandler = new Hono()
  .get(
    '/analyzer',
    getAnalyzerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/analyzer',
    putAnalyzerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyzer/:analyzerName/archive-rule',
    getAnalyzerAnalyzerNameArchiveRuleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/analyzer/:analyzerName/archive-rule',
    putAnalyzerAnalyzerNameArchiveRuleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyzer/:analyzerName',
    getAnalyzerAnalyzerNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/analyzer/:analyzerName',
    deleteAnalyzerAnalyzerNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    getAnalyzerAnalyzerNameArchiveRuleRuleNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    putAnalyzerAnalyzerNameArchiveRuleRuleNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    deleteAnalyzerAnalyzerNameArchiveRuleRuleNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
