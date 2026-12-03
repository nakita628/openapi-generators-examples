import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListSourceCredentialsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListSourceCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSourceCredentials',
  postXAmzTargetCodeBuild20161006ListSourceCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
