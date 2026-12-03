import { Hono } from 'hono'
import { postVisitorIdentification202609TokensCreateHandler } from '../routes'

export const visitorIdentificationHandler = new Hono().post(
  '/visitor-identification/2026-09/tokens/create',
  postVisitorIdentification202609TokensCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
