import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceDescribeRepositoriesHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceDescribeRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
  postXAmzTargetSpencerFrontendServiceDescribeRepositoriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
