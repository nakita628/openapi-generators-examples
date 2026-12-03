import { Hono } from 'hono'
import { getAnalyzedResourceAnalyzerArnResourceArnHandler } from '../routes'

export const analyzedResourceAnalyzerArnResourceArnHandler = new Hono().get(
  '/analyzed-resource#analyzerArn&resourceArn',
  getAnalyzedResourceAnalyzerArnResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
