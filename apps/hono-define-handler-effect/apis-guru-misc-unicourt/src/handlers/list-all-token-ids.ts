import { Hono } from 'hono'
import { putListAllTokenIdsHandler } from '../routes'

export const listAllTokenIdsHandler = new Hono().put(
  '/listAllTokenIds',
  putListAllTokenIdsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
