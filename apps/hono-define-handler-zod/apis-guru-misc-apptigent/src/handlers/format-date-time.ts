import { Hono } from 'hono'
import { postFormatDateTimeHandler } from '../routes'

export const formatDateTimeHandler = new Hono().post(
  '/FormatDateTime',
  postFormatDateTimeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
