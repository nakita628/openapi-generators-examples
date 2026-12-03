import { Hono } from 'hono'
import { postV1betaTokenHandler } from '../routes'

export const v1betaHandler = new Hono().post(
  '/v1beta/token',
  postV1betaTokenHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
