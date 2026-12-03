import { Hono } from 'hono'
import { postRemoveTemplateActionHandler } from '../routes'

export const removeTemplateActionHandler = new Hono().post(
  '/RemoveTemplateAction',
  postRemoveTemplateActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
