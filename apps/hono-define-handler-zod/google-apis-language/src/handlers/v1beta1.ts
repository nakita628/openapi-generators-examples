import { Hono } from 'hono'
import {
  postV1beta1DocumentsAnalyzeEntitiesHandler,
  postV1beta1DocumentsAnalyzeSentimentHandler,
  postV1beta1DocumentsAnalyzeSyntaxHandler,
  postV1beta1DocumentsAnnotateTextHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/documents:analyzeEntities',
    postV1beta1DocumentsAnalyzeEntitiesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/documents:analyzeSentiment',
    postV1beta1DocumentsAnalyzeSentimentHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/documents:analyzeSyntax',
    postV1beta1DocumentsAnalyzeSyntaxHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/documents:annotateText',
    postV1beta1DocumentsAnnotateTextHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
