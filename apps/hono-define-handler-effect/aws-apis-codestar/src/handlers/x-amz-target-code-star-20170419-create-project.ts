import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419CreateProjectHandler } from '../routes'

export const xAmzTargetCodeStar20170419CreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.CreateProject',
  postXAmzTargetCodeStar20170419CreateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
