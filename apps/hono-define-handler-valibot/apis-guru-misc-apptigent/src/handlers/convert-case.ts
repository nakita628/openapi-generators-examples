import { Hono } from 'hono'
import { postConvertCaseHandler } from '../routes'

export const convertCaseHandler = new Hono().post(
  '/ConvertCase',
  postConvertCaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
