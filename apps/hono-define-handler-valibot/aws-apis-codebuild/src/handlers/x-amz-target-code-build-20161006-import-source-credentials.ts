import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ImportSourceCredentialsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ImportSourceCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ImportSourceCredentials',
  postXAmzTargetCodeBuild20161006ImportSourceCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
