import { Hono } from 'hono'
import { postCompareStringsHandler } from '../routes'

export const compareStringsHandler = new Hono().post(
  '/CompareStrings',
  postCompareStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
