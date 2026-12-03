import { Hono } from 'hono'
import { getFormsHandler, getFormsFormNameHandler } from '../routes'

export const formsHandler = new Hono()
  .get(
    '/forms',
    getFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/forms/:form_name',
    getFormsFormNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
