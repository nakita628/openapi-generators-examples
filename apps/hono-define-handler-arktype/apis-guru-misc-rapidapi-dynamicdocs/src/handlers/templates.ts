import { Hono } from 'hono'
import { postTemplatesTemplateTokenCompileHandler } from '../routes'

export const templatesHandler = new Hono().post(
  '/templates/:template-token/compile',
  postTemplatesTemplateTokenCompileHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
)
