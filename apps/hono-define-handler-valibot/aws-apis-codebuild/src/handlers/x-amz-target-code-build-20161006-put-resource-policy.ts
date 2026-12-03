import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006PutResourcePolicyHandler } from '../routes'

export const xAmzTargetCodeBuild20161006PutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.PutResourcePolicy',
  postXAmzTargetCodeBuild20161006PutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
