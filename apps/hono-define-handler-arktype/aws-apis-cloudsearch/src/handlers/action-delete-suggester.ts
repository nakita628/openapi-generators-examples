import { Hono } from 'hono'
import { getActionDeleteSuggesterHandler, postActionDeleteSuggesterHandler } from '../routes'

export const actionDeleteSuggesterHandler = new Hono()
  .get(
    '/#Action=DeleteSuggester',
    getActionDeleteSuggesterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSuggester',
    postActionDeleteSuggesterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
