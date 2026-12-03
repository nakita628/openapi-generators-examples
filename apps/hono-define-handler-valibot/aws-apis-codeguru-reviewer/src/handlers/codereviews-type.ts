import { Hono } from 'hono'
import { getCodereviewsTypeHandler } from '../routes'

export const codereviewsTypeHandler = new Hono().get(
  '/codereviews#Type',
  getCodereviewsTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
