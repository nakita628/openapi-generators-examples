import { Hono } from 'hono'
import {
  getResourcePolicyResourceArnHandler,
  postResourcePolicyResourceArnHandler,
  deleteResourcePolicyResourceArnHandler,
} from '../routes'

export const resourcePolicyHandler = new Hono()
  .get(
    '/resource-policy/:resourceArn',
    getResourcePolicyResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resource-policy/:resourceArn',
    postResourcePolicyResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/resource-policy/:resourceArn',
    deleteResourcePolicyResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
