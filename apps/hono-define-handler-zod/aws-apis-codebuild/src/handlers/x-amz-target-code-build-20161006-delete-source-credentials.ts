import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DeleteSourceCredentialsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DeleteSourceCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteSourceCredentials',
  postXAmzTargetCodeBuild20161006DeleteSourceCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
