import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901DescribeContainerHandler } from '../routes'

export const xAmzTargetMediaStore20170901DescribeContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DescribeContainer',
  postXAmzTargetMediaStore20170901DescribeContainerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
