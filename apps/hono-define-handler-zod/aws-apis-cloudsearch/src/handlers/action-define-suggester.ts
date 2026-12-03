import { Hono } from 'hono'
import { getActionDefineSuggesterHandler, postActionDefineSuggesterHandler } from '../routes'

export const actionDefineSuggesterHandler = new Hono()
  .get(
    '/#Action=DefineSuggester',
    getActionDefineSuggesterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DefineSuggester',
    postActionDefineSuggesterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
