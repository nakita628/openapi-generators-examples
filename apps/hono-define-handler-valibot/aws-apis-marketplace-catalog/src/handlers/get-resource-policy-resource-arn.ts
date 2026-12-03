import { Hono } from 'hono'
import { getGetResourcePolicyResourceArnHandler } from '../routes'

export const getResourcePolicyResourceArnHandler = new Hono().get(
  '/GetResourcePolicy#resourceArn',
  getGetResourcePolicyResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
