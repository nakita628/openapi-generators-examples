import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901ListContainersHandler } from '../routes'

export const xAmzTargetMediaStore20170901ListContainersHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.ListContainers',
  postXAmzTargetMediaStore20170901ListContainersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
