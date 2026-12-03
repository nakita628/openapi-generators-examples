import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814DiscoverInputSchemaHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema',
  postXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
