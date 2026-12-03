import { Hono } from 'hono'
import { deleteDeleteResourcePolicyResourceArnHandler } from '../routes'

export const deleteResourcePolicyResourceArnHandler = new Hono().delete(
  '/DeleteResourcePolicy#resourceArn',
  deleteDeleteResourcePolicyResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
