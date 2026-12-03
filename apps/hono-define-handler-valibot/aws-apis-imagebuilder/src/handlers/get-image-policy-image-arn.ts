import { Hono } from 'hono'
import { getGetImagePolicyImageArnHandler } from '../routes'

export const getImagePolicyImageArnHandler = new Hono().get(
  '/GetImagePolicy#imageArn',
  getGetImagePolicyImageArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
