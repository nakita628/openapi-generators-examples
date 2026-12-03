import { Hono } from 'hono'
import { deletePitHandler } from '../routes'

export const pitHandler = new Hono().delete(
  '/_pit',
  deletePitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
