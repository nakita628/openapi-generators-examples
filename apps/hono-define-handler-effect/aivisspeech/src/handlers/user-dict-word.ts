import { Hono } from 'hono'
import {
  postUserDictWordHandler,
  putUserDictWordWordUuidHandler,
  deleteUserDictWordWordUuidHandler,
} from '../routes'

export const userDictWordHandler = new Hono()
  .post(
    '/user_dict_word',
    postUserDictWordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user_dict_word/:word_uuid',
    putUserDictWordWordUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user_dict_word/:word_uuid',
    deleteUserDictWordWordUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
