import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419DeleteProjectHandler } from '../routes'

export const xAmzTargetCodeStar20170419DeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DeleteProject',
  postXAmzTargetCodeStar20170419DeleteProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
