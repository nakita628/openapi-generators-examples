import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource',
    postXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
