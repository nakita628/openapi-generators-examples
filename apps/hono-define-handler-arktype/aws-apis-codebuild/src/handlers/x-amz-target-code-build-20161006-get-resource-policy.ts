import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006GetResourcePolicyHandler } from '../routes'

export const xAmzTargetCodeBuild20161006GetResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.GetResourcePolicy',
  postXAmzTargetCodeBuild20161006GetResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
