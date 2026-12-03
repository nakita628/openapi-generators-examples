import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419ListProjectsHandler } from '../routes'

export const xAmzTargetCodeStar20170419ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListProjects',
  postXAmzTargetCodeStar20170419ListProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
