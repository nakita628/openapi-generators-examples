import { Hono } from 'hono'
import { postImproveHandler } from '../routes'

export const improveHandler = new Hono().post(
  '/improve',
  postImproveHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
