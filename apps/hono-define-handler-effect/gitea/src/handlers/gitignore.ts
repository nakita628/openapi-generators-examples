import { Hono } from 'hono'
import { getGitignoreTemplatesHandler, getGitignoreTemplatesNameHandler } from '../routes'

export const gitignoreHandler = new Hono()
  .get(
    '/gitignore/templates',
    getGitignoreTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitignore/templates/:name',
    getGitignoreTemplatesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
