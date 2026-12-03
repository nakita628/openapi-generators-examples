import { Hono } from 'hono'
import { postDeleteDisputeDefenseDocumentHandler } from '../routes'

export const deleteDisputeDefenseDocumentHandler = new Hono().post(
  '/deleteDisputeDefenseDocument',
  postDeleteDisputeDefenseDocumentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
