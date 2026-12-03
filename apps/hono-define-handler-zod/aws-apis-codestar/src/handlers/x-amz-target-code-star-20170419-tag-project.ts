import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419TagProjectHandler } from '../routes'

export const xAmzTargetCodeStar20170419TagProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.TagProject',
  postXAmzTargetCodeStar20170419TagProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
