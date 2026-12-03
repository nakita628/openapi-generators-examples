import { Hono } from 'hono'
import { postSupplyDefenseDocumentHandler } from '../routes'

export const supplyDefenseDocumentHandler = new Hono().post(
  '/supplyDefenseDocument',
  postSupplyDefenseDocumentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
