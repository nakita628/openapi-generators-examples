import { Hono } from 'hono'
import {
  getInputsHandler,
  postInputsHandler,
  getInputsInputNameHandler,
  putInputsInputNameHandler,
  deleteInputsInputNameHandler,
} from '../routes'

export const inputsHandler = new Hono()
  .get(
    '/inputs',
    getInputsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inputs',
    postInputsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inputs/:inputName',
    getInputsInputNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/inputs/:inputName',
    putInputsInputNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inputs/:inputName',
    deleteInputsInputNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
