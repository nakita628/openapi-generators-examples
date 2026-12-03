import { Hono } from 'hono'
import { postEffectivePoliciesHandler } from '../routes'

export const effectivePoliciesHandler = new Hono().post(
  '/effective-policies',
  postEffectivePoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
