import { Hono } from 'hono'
import { postDocumentsMoveHandler } from '../routes'

export const documentsMoveHandler = new Hono().post(
  '/documents.move',
  postDocumentsMoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
