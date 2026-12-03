import { Hono } from 'hono'
import {
  get20130101SearchFormatSdkPrettyTrueQHandler,
  get20130101SuggestFormatSdkPrettyTrueQSuggesterHandler,
  post20130101DocumentsBatchFormatSdkContentTypeHandler,
} from '../routes'

export const _20130101Handler = new Hono()
  .get(
    '/2013-01-01/search#format=sdk&pretty=true&q',
    get20130101SearchFormatSdkPrettyTrueQHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-01-01/suggest#format=sdk&pretty=true&q&suggester',
    get20130101SuggestFormatSdkPrettyTrueQSuggesterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-01-01/documents/batch#format=sdk&Content-Type',
    post20130101DocumentsBatchFormatSdkContentTypeHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
