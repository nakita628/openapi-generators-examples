import { Hono } from 'hono'
import { getV1betaNameHandler } from '../routes'

export const v1betaHandler = new Hono().get(
  '/v1beta/:name',
  getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
