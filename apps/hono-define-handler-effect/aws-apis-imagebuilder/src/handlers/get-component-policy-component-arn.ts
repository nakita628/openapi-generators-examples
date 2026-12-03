import { Hono } from 'hono'
import { getGetComponentPolicyComponentArnHandler } from '../routes'

export const getComponentPolicyComponentArnHandler = new Hono().get(
  '/GetComponentPolicy#componentArn',
  getGetComponentPolicyComponentArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
