import { Hono } from 'hono'
import { postImportUserDictHandler } from '../routes'

export const importUserDictHandler = new Hono().post(
  '/import_user_dict',
  postImportUserDictHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
