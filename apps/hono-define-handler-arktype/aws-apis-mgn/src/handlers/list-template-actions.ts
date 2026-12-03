import { Hono } from 'hono'
import { postListTemplateActionsHandler } from '../routes'

export const listTemplateActionsHandler = new Hono().post(
  '/ListTemplateActions',
  postListTemplateActionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
