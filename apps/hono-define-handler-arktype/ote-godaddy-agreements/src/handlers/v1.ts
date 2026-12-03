import { Hono } from 'hono'
import { getV1AgreementsHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  getV1AgreementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
