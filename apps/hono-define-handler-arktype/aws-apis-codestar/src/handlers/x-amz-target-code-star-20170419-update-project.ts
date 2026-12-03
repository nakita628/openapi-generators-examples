import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419UpdateProjectHandler } from '../routes'

export const xAmzTargetCodeStar20170419UpdateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.UpdateProject',
  postXAmzTargetCodeStar20170419UpdateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
