import { Hono } from 'hono'
import { postGetTaxFormHandler } from '../routes'

export const getTaxFormHandler = new Hono().post(
  '/getTaxForm',
  postGetTaxFormHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
