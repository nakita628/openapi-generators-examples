import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DiscoverInputSchemaHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DiscoverInputSchemaHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema',
  postXAmzTargetKinesisAnalytics20180523DiscoverInputSchemaHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
