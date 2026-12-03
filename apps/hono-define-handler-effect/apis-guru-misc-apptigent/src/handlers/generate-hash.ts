import { Hono } from 'hono'
import { postGenerateHashHandler } from '../routes'

export const generateHashHandler = new Hono().post(
  '/GenerateHash',
  postGenerateHashHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
