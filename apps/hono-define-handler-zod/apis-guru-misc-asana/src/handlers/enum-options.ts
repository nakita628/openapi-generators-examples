import { Hono } from 'hono'
import { putEnumOptionsEnumOptionGidHandler } from '../routes'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  putEnumOptionsEnumOptionGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
