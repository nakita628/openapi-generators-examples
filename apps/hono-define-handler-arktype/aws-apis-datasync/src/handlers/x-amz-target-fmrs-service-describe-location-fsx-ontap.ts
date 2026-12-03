import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationFsxOntapHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationFsxOntapHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
  postXAmzTargetFmrsServiceDescribeLocationFsxOntapHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
