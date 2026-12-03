import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteResourcePolicy',
  postXAmzTargetCodeBuild20161006DeleteResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
