import { Hono } from 'hono'
import {
  getNlpAnnotateIndexHandler,
  postNlpAnnotateIndexHandler,
  getNlpAnnotateEntitiesHandler,
  postNlpAnnotateEntitiesHandler,
} from '../routes'

export const nlpHandler = new Hono()
  .get(
    '/nlp/annotate/',
    getNlpAnnotateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nlp/annotate/',
    postNlpAnnotateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nlp/annotate/entities',
    getNlpAnnotateEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nlp/annotate/entities',
    postNlpAnnotateEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
