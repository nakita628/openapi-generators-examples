import { Hono } from 'hono'
import { getFormsFormIdSubmissionsHandler } from '../routes'

export const formsHandler = new Hono().get(
  '/forms/:form_id/submissions',
  getFormsFormIdSubmissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
