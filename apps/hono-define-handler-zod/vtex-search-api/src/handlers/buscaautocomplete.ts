import { Hono } from 'hono'
import { getBuscaautocompleteHandler } from '../routes'

export const buscaautocompleteHandler = new Hono().get(
  '/buscaautocomplete',
  getBuscaautocompleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
