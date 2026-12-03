import { Hono } from 'hono'
import {
  getLettersLtrIdHandler,
  deleteLettersLtrIdHandler,
  getLettersHandler,
  postLettersHandler,
} from '../routes'

export const lettersHandler = new Hono()
  .get(
    '/letters/:ltr_id',
    getLettersLtrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/letters/:ltr_id',
    deleteLettersLtrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/letters',
    getLettersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/letters',
    postLettersHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
