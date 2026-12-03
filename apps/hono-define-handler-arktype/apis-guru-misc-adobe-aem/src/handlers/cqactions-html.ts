import { Hono } from 'hono'
import { postCqactionsHtmlHandler } from '../routes'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  postCqactionsHtmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
