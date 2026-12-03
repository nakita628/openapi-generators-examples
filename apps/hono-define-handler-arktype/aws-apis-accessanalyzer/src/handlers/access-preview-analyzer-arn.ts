import { Hono } from 'hono'
import { getAccessPreviewAnalyzerArnHandler } from '../routes'

export const accessPreviewAnalyzerArnHandler = new Hono().get(
  '/access-preview#analyzerArn',
  getAccessPreviewAnalyzerArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
