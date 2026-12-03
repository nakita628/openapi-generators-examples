import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceDescribeRegistriesHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceDescribeRegistriesHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
  postXAmzTargetSpencerFrontendServiceDescribeRegistriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
